<div align="center">

# Expo Gallery

[English](README.md) · **简体中文**

一个 Expo Router 应用里集中展示 22 个 Expo SDK 模块：图片、SF Symbols、毛玻璃、渐变、Liquid Glass、触感反馈、设备信息、电池、传感器、相机与扫码、相册选图、语音朗读、定位、SQLite、文件、钥匙串、加密等。<br/>
每个页面都按实际应用的方式使用一个模块，包括权限申请、事件和原生视图。<br/>
在 Windows、Linux、macOS 上用 [KXBuild](https://github.com/kxbuild/kxbuild) 即可编译并安装到 iPhone 上运行。

<img src="docs/screenshots/home.png" width="280" alt="Expo Gallery 运行在 iPhone 上" />

</div>

## 包含内容

| 分组 | 示例 | 模块 |
|---|---|---|
| **界面** | Image：`contentFit`、blurhash 占位图、过渡动画、缓存 | `expo-image` |
| | SF Symbols：渲染模式与符号动画 | `expo-symbols` |
| | Blur：`BlurView` 色调与强度 | `expo-blur` |
| | Linear Gradient：方向、色标、渐变按钮、渐隐遮罩 | `expo-linear-gradient` |
| | Glass Effect：Liquid Glass 视图（iOS 26） | `expo-glass-effect` |
| | Haptics：冲击、通知与选择反馈 | `expo-haptics` |
| **设备** | Device & App：机型、系统、内存、应用配置 | `expo-device`、`expo-constants` |
| | Battery：电量、充电状态、低电量模式 | `expo-battery` |
| | Brightness：读取和设置屏幕亮度 | `expo-brightness` |
| | Network：网络类型、可达性、IP 地址 | `expo-network` |
| | Localization：语言区域、地区、日历、时区、`Intl` 格式化 | `expo-localization` |
| | Sensors：加速度计、陀螺仪、磁力计、气压计 | `expo-sensors` |
| **媒体与定位** | Camera：预览、拍照、手电筒、二维码与条码扫描 | `expo-camera` |
| | Image Picker：多选、裁剪或直接拍照 | `expo-image-picker` |
| | Speech：多语言文本朗读 | `expo-speech` |
| | Location：当前位置、逆地理编码、指南针 | `expo-location` |
| **数据** | SQLite：重启后仍保留的待办清单 | `expo-sqlite` |
| | File System：写入、读取、列出、分享和删除文件 | `expo-file-system`、`expo-sharing` |
| | Secure Store：基于钥匙串的键值存储 | `expo-secure-store` |
| | Crypto：MD5 / SHA 摘要、UUID、随机字节 | `expo-crypto` |
| | Clipboard：复制与粘贴 | `expo-clipboard` |
| | Web Browser：应用内 Safari 与分享面板 | `expo-web-browser`、`expo-sharing` |

导航使用 Expo Router 的原生标签栏和原生栈（大标题、标题栏搜索框）。应用跟随系统的浅色 / 深色模式。

<img src="docs/screenshots/demos.png" alt="示例页面" />

## 在 iPhone 上运行

准备：已安装 Node.js 和 KXBuild（[安装说明](https://github.com/kxbuild/kxbuild/blob/main/README_zh.md)），并配置好[签名](https://github.com/kxbuild/kxbuild/blob/main/README_zh.md)。

```shell
git clone https://github.com/kxbuild/expo-gallery.git
cd expo-gallery
npm install

# 仅首次编译需要：生成 iOS 工程（expo prebuild）并安装 Pods
kxbuild doctor .
cd ios
pod install
cd ..

# 编译 Release（JavaScript 打包进应用），安装到 USB 连接的 iPhone 并启动
kxbuild run ios/ExpoGallery.xcworkspace -s ExpoGallery -c Release
```

`ios/` 目录由 `app.json` 生成，不纳入版本库。修改 `app.json` 或新增带原生代码的模块后，重新运行 `kxbuild doctor .` 和 `pod install`。

Bundle ID 是 `com.kxbuild.expogallery`。如果你的描述文件不包含它，在第一次运行 `kxbuild doctor .` 之前修改 `app.json` 里的 `ios.bundleIdentifier`。

想启动后直接打开某个示例，把它的 id 作为启动参数传入，例如 `--args "-demo camera"`。全部 id 见 [src/demos/index.ts](src/demos/index.ts)。

### 在 VS Code 里使用 Fast Refresh

安装 KXBuild 扩展，打开本目录，在 KXBuild 视图里选中 iPhone 后按 F5。Debug 版通过 USB 线从 Expo 开发服务器加载 JavaScript，保存文件后改动立即出现在手机上。

## 目录结构

```
app.json                     应用名、Bundle ID、权限说明文字、配置插件
src/app/                     Expo Router 路由
  _layout.tsx                原生标签栏：Modules 和 About
  (modules)/index.tsx        可搜索的模块列表
  (modules)/[id].tsx         每个示例一个路由
  about.tsx
src/demos/                   按文件分组的示例；index.ts 列出全部示例
src/components/kit.tsx       Page、Section、Info、Button、PermissionGate
```

新增示例：用 `npx expo install` 安装模块，在 `src/demos/` 里写组件，加到 `src/demos/index.ts` 的 `groups`，如果模块带配置插件，再加进 `app.json`。

## 相关仓库

- [**KXBuild**](https://github.com/kxbuild/kxbuild)：在 Windows、Linux、macOS 上编译、运行、发布 iOS App 的命令行工具和 VS Code 插件
- [SwiftUI Gallery](https://github.com/kxbuild/swift-gallery)：15 个 SwiftUI 示例：控件、列表、动画、手势、Swift Charts、MapKit、SwiftData
- [UIKit Gallery（Objective-C）](https://github.com/kxbuild/objc-gallery)：14 个 Objective-C 编写的 UIKit 示例，所有视图都在代码里创建
- [Flutter Gallery](https://github.com/kxbuild/flutter-gallery)：Material 与 Cupertino 组件，外加四个完整示例应用
- [React Native Gallery](https://github.com/kxbuild/react-native-gallery)：16 个 React Native 内置组件与 API 示例
- [Godot Gallery](https://github.com/kxbuild/godot-gallery)：10 个 Godot 4 示例，导出为 iOS 工程
- [Unity Gallery](https://github.com/kxbuild/unity-gallery)：10 个 Unity 6 示例，导出为 iOS 工程
- [KXBuild 应用模板](https://github.com/kxbuild/kxbuild-app-templates)：`kxbuild project create` 和 `add-target` 使用的项目与 target 模板，欢迎贡献

## 许可证

Apache 2.0，见 [LICENSE](LICENSE)；沿用自 Expo 应用模板的代码保留其 MIT 声明，见 [NOTICE](NOTICE)。Expo 是 650 Industries, Inc. 的商标。
