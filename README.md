# React Native WebView Boilerplate

Expo SDK 54 기반의 최소 React Native WebView 보일러플레이트입니다. 웹 서비스를 Android와 iOS 앱으로 감싸는 시작점으로 사용합니다.

## 포함 기능

- Expo Router 기반 Stack 라우팅
- `react-native-webview` 기반 단일 WebView 화면
- 상단 상태바와 하단 제스처 영역 Safe Area
- 시스템 라이트/다크 테마
- Android, iOS, Web 실행 스크립트
- `onMessage`를 통한 `window.ReactNativeWebView` 브리지 주입

`onMessage`는 웹 서비스에서 앱 WebView 여부를 판별할 때 사용합니다. 해당 구분이 필요 없다면 제거해도 됩니다.

## 프로젝트 구조

```text
app/
├── _layout.tsx          # 루트 Stack과 시스템 테마
└── (tabs)/              # 기존 라우트 그룹명이며 하단 탭은 없음
    ├── _layout.tsx      # 헤더 없는 Stack
    └── index.tsx        # Safe Area + WebView
hooks/
├── use-color-scheme.ts
└── use-color-scheme.web.ts
assets/images/           # 앱 아이콘, 스플래시, 파비콘
```

## 요구 사항

- Node.js 20.19 이상
- npm
- 테스트할 웹 서비스
- Android: Android SDK Platform Tools 또는 Android Studio
- iOS: macOS와 Xcode 또는 iPhone의 Expo Go

## 설치

```bash
npm ci
```

## WebView URL 설정

기본 URL은 [`app/(tabs)/index.tsx`](<app/(tabs)/index.tsx>)의 다음 값입니다.

```tsx
source={{ uri: "http://localhost:5173" }}
```

환경에 맞게 변경합니다.

| 실행 환경 | URL 예시 |
| --- | --- |
| Android + `adb reverse` | `http://localhost:5173` |
| Android Emulator 직접 연결 | `http://10.0.2.2:5173` |
| iOS Simulator | `http://localhost:5173` |
| Android/iPhone 실기기 Wi-Fi | `http://<개발 PC의 LAN IP>:5173` |
| 운영 앱 | `https://example.com` |

실기기에서 LAN IP를 사용할 때는 휴대폰과 개발 PC가 같은 네트워크에 있어야 하며, 웹 개발 서버도 외부 접속을 허용해야 합니다. Vite라면 다음과 같이 실행합니다.

```bash
npm run dev -- --host 0.0.0.0
```

운영 앱에는 HTTPS URL을 사용하세요.

## Android 실기기 테스트

1. 휴대폰에서 개발자 옵션과 USB 디버깅을 활성화합니다.
2. USB로 연결하고 휴대폰의 디버깅 허용 팝업을 승인합니다.
3. WebView 대상 웹 서버를 실행합니다.
4. 다음 명령을 실행합니다.

```bash
export PATH="$PATH:$HOME/Library/Android/sdk/platform-tools"
adb devices
adb reverse tcp:5173 tcp:5173
npm start
```

Expo Go에서 터미널의 QR 코드를 스캔합니다. Metro까지 USB로 연결하려면 다음을 사용합니다.

```bash
adb reverse tcp:8081 tcp:8081
npx expo start --localhost
```

USB를 다시 연결하면 `adb reverse` 설정을 다시 실행해야 할 수 있습니다.

## Android Emulator 테스트

WebView URL을 `http://10.0.2.2:5173`으로 설정한 뒤 실행합니다.

```bash
npm start
```

터미널에서 `a`를 누릅니다. `localhost` URL을 유지하려면 실기기와 동일하게 `adb reverse tcp:5173 tcp:5173`을 사용합니다.

## iOS Simulator 테스트

Xcode와 iOS Simulator를 설치한 macOS에서 WebView 대상 웹 서버를 먼저 실행합니다.

```bash
npm start
```

터미널에서 `i`를 누릅니다. 다른 시뮬레이터를 선택하려면 `Shift+i`를 사용합니다. 기본 `http://localhost:5173` URL을 그대로 사용할 수 있습니다.

## iPhone 실기기 테스트

가장 간단한 방법은 Expo Go입니다.

1. iPhone과 Mac을 같은 Wi-Fi에 연결합니다.
2. iPhone에 Expo Go를 설치합니다.
3. WebView URL을 `http://<Mac의 LAN IP>:5173` 또는 접근 가능한 HTTPS URL로 설정합니다.
4. 웹 개발 서버를 `--host 0.0.0.0` 옵션으로 실행합니다.
5. 앱을 실행하고 iPhone 카메라로 QR 코드를 스캔합니다.

```bash
npm start
```

Metro 연결이 되지 않으면 다음을 사용할 수 있습니다. 이 터널은 Metro 연결만 해결하며 WebView 대상 서버도 iPhone에서 별도로 접근 가능해야 합니다.

```bash
npx expo start --tunnel
```

## iOS 네이티브 빌드 테스트

Expo Go가 아닌 실제 앱 바이너리를 테스트하려면 Xcode가 설치된 Mac에서 실행합니다.

```bash
npx expo run:ios              # iOS Simulator
npx expo run:ios --device     # 연결된 iPhone
```

iPhone 빌드 전에는 `app.json`의 `ios.bundleIdentifier`를 팀에서 사용하는 고유 값으로 설정하고 Xcode 서명 구성을 완료해야 합니다.

## 검사

```bash
npm run lint
npx tsc --noEmit
```

## 스크립트

| 명령어 | 설명 |
| --- | --- |
| `npm start` | Expo 개발 서버 |
| `npm run android` | Android 네이티브 빌드 및 실행 |
| `npm run ios` | iOS 네이티브 빌드 및 실행 |
| `npm run web` | Web 실행 |
| `npm run lint` | ESLint 검사 |

## 참고

- [Expo 개발 시작](https://docs.expo.dev/get-started/start-developing/)
- [iOS Simulator 설정](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo 로컬 네이티브 빌드](https://docs.expo.dev/more/expo-cli/)
- [React Native WebView](https://docs.expo.dev/versions/latest/sdk/webview/)
