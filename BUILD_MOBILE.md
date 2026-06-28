# Compilar las apps nativas (Android `.apk` / iOS `.ipa`)

**Red Mesh La Guaira** es una app web (React + Vite) que se empaqueta como app
nativa con [Capacitor](https://capacitorjs.com/). La web se compila a la carpeta
`dist/` y Capacitor la incrusta dentro de un WebView nativo en Android e iOS.

> Requisito previo común: la web debe servir con **rutas relativas**. Por eso en
> `vite.config.ts` está configurado `base: './'`. Sin esto, los assets no cargan
> dentro del WebView nativo.

---

## 0. Estructura y comandos rápidos

```
capacitor.config.ts   # appId = ve.laguaira.redmesh, appName, webDir = dist
android/              # proyecto Gradle nativo (bajo control de versiones)
ios/                  # proyecto Xcode nativo (bajo control de versiones)
```

Scripts npm añadidos:

| Script                 | Qué hace                                                        |
| ---------------------- | --------------------------------------------------------------- |
| `npm run build`        | Compila la web a `dist/` (`tsc -b && vite build`).             |
| `npm run cap:sync`     | `build` + `cap sync` (copia `dist/` a android/ e ios/).        |
| `npm run cap:android`  | `build` + `cap sync android` + abre Android Studio.            |
| `npm run cap:ios`      | `build` + `cap sync ios` + abre Xcode.                         |
| `npm run android:apk`  | `build` + sync + `./gradlew assembleDebug` (genera el `.apk`). |

El ciclo de trabajo siempre es: **cambiar la web → `npm run build` → `npx cap sync`**.

---

## 1. Compilar el `.apk` (Android) en local

### Requisitos

- **Node.js 18+**.
- **JDK 17 o 21** (Temurin/OpenJDK).
  ⚠️ Con **JDK 25 la compilación falla** (`Unsupported class file major version 69`),
  porque el Android Gradle Plugin / wrapper de Gradle aún no lo soportan. Usa una
  LTS soportada.
- **Android SDK** (vía Android Studio o las *command line tools*). Define
  `ANDROID_HOME` (o crea `android/local.properties` con `sdk.dir=/ruta/al/sdk`).

### Pasos

```bash
npm ci
npm run build
npx cap sync android
cd android
./gradlew assembleDebug
```

El APK queda en:

```
android/app/build/outputs/apk/debug/app-debug.apk
```

Es un build **debug** firmado automáticamente con la *debug keystore* de Android:
se instala en cualquier teléfono activando "Instalar apps de orígenes desconocidos".

### APK/AAB de release (Google Play)

Para publicar en Google Play necesitas un **keystore propio** (`.jks`) y compilar
con `./gradlew assembleRelease` (o `bundleRelease` para `.aab`), configurando el
`signingConfig` en `android/app/build.gradle` con las contraseñas (idealmente
inyectadas como variables/secrets). Eso queda fuera del flujo de demo.

---

## 2. Compilar el `.ipa` (iOS) en local

### Requisitos

- Un **Mac con macOS** + **Xcode** (no se puede compilar iOS en Linux/Windows).
- Node.js 18+.
- Capacitor 8 usa **Swift Package Manager**, así que **no** necesitas CocoaPods.

### Pasos (sin firmar, solo para validar que compila)

```bash
npm ci
npm run build
npx cap sync ios
open ios/App/App.xcodeproj   # o trabaja desde la línea de comandos
```

Desde Xcode: selecciona el esquema **App**, elige un dispositivo/"Any iOS Device"
y usa *Product → Archive*. Para distribuir, *Distribute App*.

Sin cuenta de Apple Developer solo puedes generar un `.ipa` **sin firmar**, útil
para pruebas pero **no instalable** en un iPhone real.

---

## 3. Compilación en CI (GitHub Actions)

Hay tres workflows en `.github/workflows/`:

### `build-android.yml` (en `ubuntu-latest`)

1. `actions/checkout` + `setup-node` + `setup-java` (Temurin **21**).
2. `android-actions/setup-android@v3` instala el Android SDK.
3. `npm ci` → `npm run build` → `npx cap sync android`.
4. `./gradlew assembleDebug` dentro de `android/`.
5. Sube `red-mesh-la-guaira-debug.apk` como **artifact** descargable.

Funciona sin secrets: el APK debug se firma con la debug keystore.

### `build-ios.yml` (en `macos-latest`)

1. `checkout` + `setup-node`.
2. `npm ci` → `npm run build` → `npx cap sync ios`.
3. `xcodebuild ... archive` con `CODE_SIGNING_ALLOWED=NO` (archive **sin firmar**).
4. Empaqueta el `.app` en `Payload/` y lo comprime como `.ipa`.
5. Sube `red-mesh-la-guaira-unsigned.ipa` como **artifact**.

Genera un `.ipa` **sin firmar** (validación de compilación / pruebas internas).

### `release.yml` (al hacer push de un tag `v*`)

Construye ambos instaladores y los **adjunta a la GitHub Release** correspondiente
al tag. Uso:

```bash
git tag v1.0.0
git push origin v1.0.0
```

---

## 4. `.ipa` firmado y distribuible: qué necesitas de Apple

Para un `.ipa` instalable en dispositivos reales o subible a TestFlight/App Store
necesitas una **cuenta de Apple Developer (de pago, 99 USD/año)** y añadir estos
**secrets** al repositorio (*Settings → Secrets and variables → Actions*):

| Secret                              | Qué es                                                            |
| ----------------------------------- | ----------------------------------------------------------------- |
| `IOS_CERTIFICATE_P12_BASE64`        | Certificado de firma (Apple Distribution / Development) `.p12`, codificado en base64. |
| `IOS_CERTIFICATE_PASSWORD`          | Contraseña con la que exportaste el `.p12`.                       |
| `IOS_PROVISIONING_PROFILE_BASE64`   | Perfil de aprovisionamiento `.mobileprovision` en base64.         |
| `IOS_TEAM_ID`                       | Tu *Apple Developer Team ID* (10 caracteres, en developer.apple.com). |

### Cómo obtenerlos (resumen)

1. En [developer.apple.com](https://developer.apple.com) crea un **App ID** que
   coincida con `ve.laguaira.redmesh`.
2. Genera un **certificado de distribución** y expórtalo desde *Keychain Access*
   como `.p12` (con contraseña).
3. Crea un **perfil de aprovisionamiento** (ad-hoc para dispositivos concretos, o
   App Store para la tienda) asociado a ese App ID y certificado.
4. Codifica los binarios en base64 para guardarlos como secret:
   ```bash
   base64 -i certificado.p12 | pbcopy
   base64 -i perfil.mobileprovision | pbcopy
   ```

### Cómo se usan en el workflow (firma)

Con esos secrets, el workflow de iOS debe, antes del archive:

1. Crear un keychain temporal e **importar el `.p12`** (`security import`).
2. Copiar el `.mobileprovision` a `~/Library/MobileDevice/Provisioning Profiles/`.
3. Ejecutar `xcodebuild archive` **con** firma (sin `CODE_SIGNING_ALLOWED=NO`),
   indicando `DEVELOPMENT_TEAM=$IOS_TEAM_ID`.
4. Exportar con `xcodebuild -exportArchive -exportOptionsPlist ExportOptions.plist`,
   donde el `method` del plist es `ad-hoc`, `development` o `app-store` según el
   perfil usado.

El workflow `build-ios.yml` actual deja el archive sin firmar a propósito; los
comentarios al inicio del archivo señalan dónde se engancharía la firma.
