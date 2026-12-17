export const APP_RESCUE_GUIDE_SLUGS = [
  'itms-90068-minimum-os-version',
  'ios-27-sdk-iphone-duo-migration',
  'google-play-tier-3-adaptive-ready',
  'legacy-flutter-react-native-cordova-takeover',
  'itms-90809-uiwebview-privacy-manifest',
  'white-label-multi-app-sdk-migration',
  'clinic-dental-pharmacy-app-rescue',
  'web-agency-native-app-oem-guide',
  'admob-storekit-foldable-ui-verification',
  'app-store-connect-secure-role-handover',
] as const

export type AppRescueGuideSlug = (typeof APP_RESCUE_GUIDE_SLUGS)[number]

export interface AppRescueGuideCodeBlock {
  readonly label: string
  readonly language: string
  readonly code: string
}

export interface AppRescueGuideSection {
  readonly id: string
  readonly eyebrow: string
  readonly heading: string
  readonly paragraphs: readonly string[]
  readonly bullets?: readonly string[]
  readonly codeBlock?: AppRescueGuideCodeBlock
}

export interface AppRescueGuideFaq {
  readonly question: string
  readonly answer: string
}

export interface AppRescueGuideLocaleContent {
  readonly badge: string
  readonly severity: 'crimson' | 'cobalt' | 'emerald'
  readonly authorAttribution?: string
  readonly shortTitle: string
  readonly title: string
  readonly metaTitle: string
  readonly metaDescription: string
  readonly summary: string
  readonly keyTakeaways: readonly string[]
  readonly sections: readonly AppRescueGuideSection[]
  readonly checklistTitle: string
  readonly checklist: readonly string[]
  readonly faqs: readonly AppRescueGuideFaq[]
}

export interface AppRescueGuide {
  readonly slug: AppRescueGuideSlug
  readonly order: string
  readonly publishedAt: string
  readonly updatedAt: string
  readonly readingMinutes: number
  readonly targetTags: readonly string[]
  readonly ja: AppRescueGuideLocaleContent
  readonly en: AppRescueGuideLocaleContent
}

export const APP_RESCUE_GUIDES: readonly AppRescueGuide[] = [
  {
    slug: 'itms-90068-minimum-os-version',
    order: '01',
    publishedAt: '2026-12-16',
    updatedAt: '2026-12-16',
    readingMinutes: 7,
    targetTags: ['ITMS-90068', 'MinimumOSVersion 15.0', 'CocoaPods', 'Xcode 27'],
    ja: {
      badge: 'GATE A · 2026.09適用済 / 2027年春 15.0必須化',
      severity: 'crimson',
      shortTitle: 'ITMS-90068（MinimumOSVersion 13.0・15.0未満）復旧手順',
      title:
        'ITMS-90068 / MinimumOSVersion 13.0・15.0未満エラーの原因と仕様書なしアプリの最短復旧手順',
      metaTitle:
        'ITMS-90068（MinimumOSVersion 13.0・15.0未満）エラー原因と仕様書なしiOSアプリ復旧手順 | AppRescue 2027',
      metaDescription:
        'App Store ConnectのITMS-90068（2026年9月iOS 13.0未満拒否・2027年春iOS 15.0未満拒否）の原因と、CocoaPodsのIPHONEOS_DEPLOYMENT_TARGET連鎖ビルドエラー解消手順を解説。0円一次コード静的診断対応。',
      summary:
        '数年ぶりにiOSアプリの軽微な文言修正や証明書更新を提出しようとした際、App Store Connectへのアップロード直後に「ITMS-90068: Invalid Bundle - MinimumOSVersion is invalid」で即時ブロックされる事象が急増しています。本稿では2026年9月および2027年春の2段階引き上げ仕様と、仕様書なしの放置アプリで頻発するCocoaPods連鎖ビルドエラーの復旧実務を解説します。',
      keyTakeaways: [
        '2026年9月9日より MinimumOSVersion 13.0未満のビルド提出が拒否されており、2027年春からは iOS 15.0以上（ITMS-90068）が必須化されます。',
        'Xcodeのターゲット設定だけを15.0に変更しても、古いPodfile.lock内のサブライブラリ（iOS 9.0〜11.0指定）やApp Extensionの不整合でアーカイブが失敗します。',
        '公開中の既存アプリが直ちにストアから削除されるわけではありませんが、次回アップデート（バグ修正・API変更等）を提出するには依存グラフ全体の順序だった引き上げが不可欠です。',
      ],
      sections: [
        {
          id: 'timeline-and-mechanism',
          eyebrow: '01 / STORE GATE SPECIFICATION',
          heading: '2026年9月（iOS 13未満ブロック）と2027年春（iOS 15未満ブロック）の2段階制限',
          paragraphs: [
            'App Store Connectは提出されるIPAバイナリ内の Info.plist に記録された MinimumOSVersion（Xcode上の IPHONEOS_DEPLOYMENT_TARGET）を機械判定しています。2026年9月9日以降は 13.0 未満のビルドがアップロード段階で拒否されており、さらに2027年春からは下限が 15.0 へ引き上げられます。',
            '同時に、2027年4月からは Xcode 27 / iOS 27+ SDK でのビルドが必須となります。Xcode 27 のツールチェーン（clang / ld）は iOS 15.0 未満を対象としたリンク自体をサポートしないため、本体ターゲットだけでなくプロジェクト内の全静的・動的フレームワークを iOS 15.0 以上へ統一する必要があります。',
          ],
          bullets: [
            '2026年9月9日〜：MinimumOSVersion < 13.0 の新規アプリおよび既存アプリアップデート提出が不可',
            '2027年春〜：MinimumOSVersion < 15.0 のビルド提出時に ITMS-90068 エラーでアップロード拒否',
            '混同注意：App Extension（NotificationServiceExtension / Widget等）が1つでも 15.0 未満のまま残っていると、本体が 15.0 でも ITMS-90068 で拒否されます',
          ],
        },
        {
          id: 'cocoapods-cascade-failure',
          eyebrow: '02 / CASCADING BUILD FAILURES',
          heading: 'なぜ Xcode の Deployment Target を変えるだけではビルドが通らないのか',
          paragraphs: [
            '2020〜2023年頃に開発され仕様書が残っていないアプリでは、Podfile.lock に当時の古い CocoaPods ライブラリ（Deployment Target 9.0〜12.0）が固定されています。最新 Xcode で開くと、サードパーティ Pod 側で「supported deployment target versions is 15.0 to 27.x」エラーや、廃止された Bitcode 設定（ENABLE_BITCODE = YES）、削除済み UIKit API のコンパイルエラーが連鎖的に発生します。',
            'まずはプロジェクト全体の pbxproj と Podfile を走査し、post_install フックによるターゲット統一と破壊的変更を含む Pod の最小限バージョン引き上げを組み合わせるのが最も安全な復旧ルートです。',
          ],
          codeBlock: {
            label: 'ios/Podfile — 全Podターゲットの MinimumOSVersion 15.0 強制統一と Bitcode 無効化例',
            language: 'ruby',
            code: `platform :ios, '15.0'

post_install do |installer|
  installer.pods_project.targets.each do |target|
    target.build_configurations.each do |config|
      # Xcode 27 / Spring 2027 ITMS-90068 基準（iOS 15.0+）へ全Podを統一
      current = config.build_settings['IPHONEOS_DEPLOYMENT_TARGET'].to_f
      if current < 15.0
        config.build_settings['IPHONEOS_DEPLOYMENT_TARGET'] = '15.0'
      end
      # 旧SDK由来の Bitcode リンクエラーを防止
      config.build_settings['ENABLE_BITCODE'] = 'NO'
    end
  end
end`,
          },
        },
        {
          id: 'zero-yen-static-triage',
          eyebrow: '03 / ZERO-DOCUMENTATION RECOVERY',
          heading: '仕様書なし・前任者不在アプリの「0円一次コード静的診断」手順',
          paragraphs: [
            '当時の開発会社と保守契約が切れている場合、いきなり手作業で pod update を実行すると依存関係が全面崩壊し、工数が青天井に膨らむ危険があります。',
            '自社iOSアプリ（Plates等）開発・AIソフトウェア工学の株式会社OpenHealth（代表取締役・博士：小田 惣也）では、当社押印済・貴社署名不要の「差し入れ型機密保持誓約書PDF」をメール送付のうえ、ローカル静的解析CLI（tools/triage_repo.py）で project.pbxproj・Podfile.lock・Info.plist を非破壊スキャンし、着手金0円・確定見積もり対象（GREEN判定）かを最短翌営業日に書面回答します。',
          ],
          codeBlock: {
            label: 'アーカイブ生成後の IPA 内全バンドル MinimumOSVersion 事前検証ワンライナー',
            language: 'bash',
            code: `# 本体 .app および埋め込み .appex / Frameworks の MinimumOSVersion を一括点検
find ./build/App.xcarchive/Products/Applications -name "Info.plist" -print0 | \\
  xargs -0 -I {} sh -c 'echo "=== {} ==="; /usr/libexec/PlistBuddy -c "Print :MinimumOSVersion" "{}" 2>/dev/null || true'`,
          },
        },
      ],
      checklistTitle: 'ITMS-90068 解消・ストア再提出前の5項目エンジニアリング確認リスト',
      checklist: [
        '本体ターゲットおよび全 App Extension（Push通知・Widget等）の IPHONEOS_DEPLOYMENT_TARGET が 15.0 以上に統一されているか',
        'Podfile の platform :ios および post_install フックで全サブターゲットが 15.0 以上に設定され、アーカイブ警告が解消されているか',
        'ENABLE_BITCODE=NO が全ターゲットに適用され、古いプリコンパイル済み XCFramework が arm64 シミュレータ／デバイス双方でリンク可能か',
        'iOS 15 引き上げに伴い挙動が変わる UINavigationBar / UITabBar の scrollEdgeAppearance（透明化問題）を公式シミュレータ＋クラウド実機で目視確認したか',
        '生成した IPA に対して altool / notarytool または Xcode Organizer の Validate App を実行し、ITMS-90068 / ITMS-90809 が 0 件であることを確認したか',
      ],
      faqs: [
        {
          question: '現在 App Store で公開中のアプリも、何もしないと2027年春にストアから削除されますか？',
          answer:
            'いいえ、アップデートを提出しない限り公開中のアプリが直ちに削除されることはありません。ただし、不具合修正・文言変更・証明書関連更新など次回のアップデートを App Store Connect へ提出する時点で MinimumOSVersion 15.0 以上への適合が必須となります。',
        },
        {
          question: '当時の開発会社が作成した設計書がなく、GitまたはZIPのソースコードしか手元にありませんが調査可能ですか？',
          answer:
            'はい、可能です。Zoom商談不要・メール＆ドキュメント完結にて、署名不要の差し入れ型機密保持誓約書PDFをお送りした後にソースコードをローカル静的解析し、0円でビルド阻害箇所と確定見積もりを提示いたします。',
        },
        {
          question: 'MinimumOSVersion を 15.0 に引き上げることで既存ユーザーへの影響はありますか？',
          answer:
            '2026年末時点で日本国内の稼働中 iPhone のほぼすべてが iOS 16 以降へ移行済みであり、iOS 14 以下の端末では旧バージョンのアプリが引き続き動作します。実運用上のユーザー離脱リスクは極めて軽微です。',
        },
      ],
    },
    en: {
      badge: 'GATE A · SEP 2026 (<13.0) & SPRING 2027 (<15.0)',
      severity: 'crimson',
      shortTitle: 'Fixing ITMS-90068 (MinimumOSVersion < 13.0 / 15.0) in Legacy Apps',
      title:
        'Resolving ITMS-90068 (MinimumOSVersion < 13.0 / 15.0) & Cascading CocoaPods Build Failures in Undocumented iOS Apps',
      metaTitle:
        'Fix ITMS-90068 MinimumOSVersion 13.0 & 15.0 Errors in Legacy iOS Apps | AppRescue 2027',
      metaDescription:
        'How to fix App Store Connect ITMS-90068 upload rejections (Sep 2026 iOS 13+ and Spring 2027 iOS 15+ enforcement) and cascading CocoaPods deployment target failures.',
      summary:
        'Enterprise iOS apps untouched for several years are increasingly hitting immediate App Store Connect upload blocks under ITMS-90068. This engineering guide covers the September 2026 (<13.0) and Spring 2027 (<15.0) enforcement thresholds, why naive Xcode target bumps trigger CocoaPods linker failures, and how static triage restores clean builds.',
      keyTakeaways: [
        'App Store Connect rejected builds with MinimumOSVersion < 13.0 starting September 9, 2026, and enforces MinimumOSVersion >= 15.0 in Spring 2027.',
        'Bumping only the main app target in Xcode often fails because legacy Podfile.lock sub-targets and embedded .appex extensions still declare iOS 9.0–12.0.',
        'Existing live apps are not delisted while unupdated, but any future bug-fix or compliance update cannot be uploaded until every embedded bundle meets the floor.',
      ],
      sections: [
        {
          id: 'timeline-and-mechanism',
          eyebrow: '01 / STORE GATE SPECIFICATION',
          heading: 'Two-Stage MinimumOSVersion Enforcement: Sep 2026 and Spring 2027',
          paragraphs: [
            'App Store Connect inspects MinimumOSVersion inside every Info.plist packaged in your IPA archive. Builds targeting below iOS 13.0 are already blocked, and Spring 2027 raises the required floor to iOS 15.0 under error code ITMS-90068.',
            'Because April 2027 also mandates building with Xcode 27 / iOS 27+ SDK—whose compiler toolchain drops support for deployment targets below iOS 15.0—every app target, framework, and extension must be aligned to 15.0+.',
          ],
          bullets: [
            'September 9, 2026+: Uploads with MinimumOSVersion < 13.0 blocked',
            'Spring 2027+: Uploads with MinimumOSVersion < 15.0 blocked (ITMS-90068)',
            'Embedded App Extensions (NotificationService, Widgets) must also declare 15.0+',
          ],
        },
        {
          id: 'cocoapods-cascade-failure',
          eyebrow: '02 / CASCADING BUILD FAILURES',
          heading: 'Eliminating Cascading CocoaPods & Bitcode Linker Errors',
          paragraphs: [
            'Legacy repositories from 2020–2023 frequently pin old CocoaPods libraries with hardcoded deployment targets and ENABLE_BITCODE=YES. Aligning all Pod sub-targets via a deterministic post_install hook prevents unnecessary full-dependency rewrites.',
          ],
          codeBlock: {
            label: 'ios/Podfile — Enforce iOS 15.0 floor and disable deprecated Bitcode across Pods',
            language: 'ruby',
            code: `platform :ios, '15.0'

post_install do |installer|
  installer.pods_project.targets.each do |target|
    target.build_configurations.each do |config|
      if config.build_settings['IPHONEOS_DEPLOYMENT_TARGET'].to_f < 15.0
        config.build_settings['IPHONEOS_DEPLOYMENT_TARGET'] = '15.0'
      end
      config.build_settings['ENABLE_BITCODE'] = 'NO'
    end
  end
end`,
          },
        },
        {
          id: 'zero-yen-static-triage',
          eyebrow: '03 / ZERO-DOCUMENTATION RECOVERY',
          heading: 'Zero-Zoom Async Static Triage Before Touching Legacy Dependencies',
          paragraphs: [
            'Operated by OpenHealth Inc. (led by Soya Oda, PhD—shipping first-party iOS apps such as Plates), our local read-only triage CLI inspects project.pbxproj and Podfile.lock under a 1-way signed Confidentiality Pledge PDF at ¥0 upfront, delivering a fixed post-approval rescue quote asynchronously via email.',
          ],
        },
      ],
      checklistTitle: '5-Point Pre-Submission Engineering Checklist for ITMS-90068',
      checklist: [
        'Main app target and all embedded .appex targets set IPHONEOS_DEPLOYMENT_TARGET >= 15.0',
        'Podfile platform and post_install hook align all third-party Pod targets to 15.0+',
        'ENABLE_BITCODE=NO applied across all build configurations',
        'UINavigationBar / UITabBar scrollEdgeAppearance regressions verified on Xcode 27 official simulator + cloud devices',
        'Archive validated with zero ITMS-90068 or ITMS-90809 warnings prior to App Store Connect submission',
      ],
      faqs: [
        {
          question: 'Will Apple remove our currently published app if we do not update it?',
          answer:
            'No. Live apps remain downloadable without updates, but any subsequent bug fix, certificate refresh, or feature submission will be blocked until MinimumOSVersion >= 15.0 is satisfied.',
        },
        {
          question: 'Can OpenHealth audit our repo without Zoom calls or existing documentation?',
          answer:
            'Yes. Our entire workflow is Zero-Zoom and 100% asynchronous: we send a pre-signed 1-way Confidentiality Pledge PDF, run local static triage for ¥0, and bill only after store approval.',
        },
        {
          question: 'How do you verify UI behavior after raising MinimumOSVersion to 15.0?',
          answer:
            'Every rescue passes our 14-point store acceptance checklist using Xcode 27 / Android official simulators & emulators plus cloud real-device environments (such as Remote TestKit).',
        },
      ],
    },
  },
  {
    slug: 'ios-27-sdk-iphone-duo-migration',
    order: '02',
    publishedAt: '2026-12-16',
    updatedAt: '2026-12-16',
    readingMinutes: 8,
    targetTags: ['iOS 27 SDK', 'iPhone Duo 669pt', 'UIScene', '1398×2034 / 2007×2853'],
    ja: {
      badge: 'GATE B · 2027年4月〜 Apple 新SDK要件とDuo対応',
      severity: 'crimson',
      shortTitle: 'iOS 27 SDK・iPhone Duo（669pt論理高／UIScene）対策とスクショ仕様',
      title:
        '2027年4月のiOS 27 SDK要件とiPhone Duo（669pt論理高／UIScene）のレイアウト・スクリーンショット対策',
      metaTitle:
        '2027年4月 iOS 27 SDK・iPhone Duo（669pt論理高・UIScene・1398×2034/2007×2853）改修ガイド | AppRescue 2027',
      metaDescription:
        '2027年4月からのiOS 27+ SDK必須化に伴うUIApplicationSceneManifest移行、互換黒帯解除後の内側669pt低縦幅による下部ボタン見切れ・中央折り目干渉対策、iOS 27.1以降のSDKでのビルド時に必須となるiPhone Duoスクリーンショットの仕様（1398×2034 / 2007×2853）を解説。',
      summary:
        '2027年4月以降、App Store Connectへ提出する新規アプリとアップデートにはiOS 27以降のSDKでのビルドが必要です。iPhone Duo専用スクリーンショットの提出が必須となるのは、iOS 27.1以降のSDKでビルドしたアプリのみです。最大のリスクは、新SDKで単純に再ビルドした瞬間に旧アプリの「左右黒帯（互換レターボックス）保護」が解除され、展開時の論理縦幅669pt制限による決済・予約ボタン見切れや中央ヒンジ被りが一斉に露呈する点にあります。',
      keyTakeaways: [
        'iOS 27+ SDKで再ビルドし UIApplicationSceneManifest（UISceneライフサイクル）へ移行すると、旧SDK向けの左右黒帯保護が外れフルキャンバス描画へ切り替わります。',
        'iPhone Duo 展開時（7.6型相当）は横幅が広がる一方、利用可能な論理縦幅が「669pt」と近年の縦長iPhone（844〜956pt）より約200pt低くなるため、ScrollView未格納の下部CTAボタンが画面外へ見切れます。',
        'iOS 27.1以降のSDKでビルドしたアプリのApp Store Connect提出には、外側カバー画面（1398×2034 px）および内側展開画面（2007×2853 px）の専用スクリーンショット登録が必要です。',
      ],
      sections: [
        {
          id: 'uiscene-and-letterbox-removal',
          eyebrow: '01 / UISCENE & LETTERBOX REMOVAL',
          heading: 'UIApplicationSceneManifest 必須化と「旧SDK黒帯保護」が外れる仕組み',
          paragraphs: [
            '古い AppDelegate ライフサイクル（UIWindow のみを手動生成し、Info.plist に UIRequiresFullScreen=true を残した構成）のアプリは、現行OS上ではシステム側が左右に黒帯を付けて旧iPhone比率のまま中央表示しています。',
            'しかし 2027年4月適用の Xcode 27 / iOS 27+ SDK 提出要件では、UIScene ライフサイクル（UIApplicationSceneManifest）および可変ウィンドウサイズへの適合が前提となります。単純に Info.plist 設定だけを変更して再ビルドすると、縦長固定で作られた Storyboard / XIB / 座標指定ビューが横広アスペクト比へ強制引き伸ばしされます。',
          ],
          codeBlock: {
            label: 'ios/App/Info.plist — UIRequiresFullScreen 撤廃と UIApplicationSceneManifest 定義例',
            language: 'xml',
            code: `<key>UIApplicationSceneManifest</key>
<dict>
  <key>UIApplicationSupportsMultipleScenes</key>
  <false/>
  <key>UISceneConfigurations</key>
  <dict>
    <key>UIWindowSceneSessionRoleApplication</key>
    <array>
      <dict>
        <key>UISceneConfigurationName</key>
        <string>Default Configuration</string>
        <key>UISceneDelegateClassName</key>
        <string>$(PRODUCT_MODULE_NAME).SceneDelegate</string>
      </dict>
    </array>
  </dict>
</dict>`,
          },
        },
        {
          id: '669pt-height-and-crease-safe-area',
          eyebrow: '02 / 669PT HEIGHT & CREASE COLLISION',
          heading: '論理縦幅「669pt」での下部ボタン見切れと、中央折り目（ヒンジ）干渉の解消',
          paragraphs: [
            '法人向け会員証・予約・ECアプリで最も多い不具合が「縦幅669pt見切れ」と「バーコードの中央折り目分断」の2点です。iPhone 14/15/16 Pro（論理高852pt前後）を前提に上端からの固定マージンで配置された「予約を確定する」「決済へ進む」ボタンは、論理高669ptの展開画面ではビューポート下端より下へ押し出されタップ不能になります。',
            'また、店舗レジで読み取る1次元バーコードやQRコード、署名入力キャンバスが画面中央（centerX）を跨いで配置されると、物理ヒンジの折り目反射でスキャナ読取率が低下します。horizontalSizeClass や画面幅閾値に応じて左右2ペイン（左：会員証バーコード／右：予約・ポイント情報）へ分離するか、Safe Area 内にスクロール可能なコンテナを設ける改修が有効です。',
          ],
          codeBlock: {
            label: 'SwiftUI / UIKit 共通指針 — 669pt低縦幅対応と展開時2ペイン分岐の実装パターン',
            language: 'swift',
            code: `struct MemberPassAdaptiveView: View {
  @Environment(\\.horizontalSizeClass) private var horizontalSizeClass

  var body: some View {
    GeometryReader { proxy in
      // iPhone Duo 展開時（幅広・論理高669pt前後）は中央ヒンジを避けて左右2ペインへ分離
      if horizontalSizeClass == .regular || proxy.size.width >= 680 {
        HStack(spacing: 24) {
          BarcodeCardPane() // 左ペイン：折り目に掛からない純白背景バーコード
            .frame(maxWidth: .infinity)
          ScrollView {
            BookingActionPane() // 右ペイン：669pt高でも確実に下部CTAへ到達可能
          }
          .frame(maxWidth: .infinity)
        }
        .padding(20)
      } else {
        ScrollView {
          VStack(spacing: 16) {
            BarcodeCardPane()
            BookingActionPane()
          }
          .padding(16)
        }
      }
    }
  }
}`,
          },
        },
        {
          id: 'screenshot-resolutions-and-verification',
          eyebrow: '03 / APP STORE CONNECT ASSETS & VERIFICATION',
          heading: 'App Store Connect 提出スクリーンショット仕様（1398×2034 / 2007×2853）と検証体制',
          paragraphs: [
            '2027年4月以降、iOS 27.1以降のSDKでビルドしたアプリを提出する場合は、App Store ConnectでiPhone Duo対応スクリーンショット（外側カバーディスプレイ 1398×2034 px ／ 内側展開ディスプレイ 2007×2853 px）の登録が求められます。レイアウトが崩れたままキャプチャを提出すると Guideline 2.1 / 4.0（UI完成度・表示欠損）でのリジェクト要因となります。',
            '株式会社OpenHealthのSTEP 2改修では、Xcode 27 / Android 公式シミュレータ・エミュレータおよびクラウド実機環境（Remote TestKit等）による14項目検収を実施し、全主要画面の証跡とストア提出用スクリーンショット一式を揃えて審査承認まで一貫代行します。',
          ],
          bullets: [
            '外側ディスプレイ提出解像度：1398×2034 px（カバー画面での片手操作・文字折り返し確認）',
            '内側ディスプレイ提出解像度：2007×2853 px（展開7.6型・669pt論理高での2ペイン／Safe Area確認）',
            '開閉トランジション検証：カバー画面 ⇄ 展開画面の切り替え時にモーダル消失やクラッシュが発生しないこと',
          ],
        },
      ],
      checklistTitle: 'iOS 27 SDK・iPhone Duo 適合の5項目エンジニアリング確認リスト',
      checklist: [
        'Xcode 27 / iOS 27+ SDK でアーカイブし、UIApplicationSceneManifest（UIScene）が有効化され UIRequiresFullScreen 依存が解消されているか',
        '展開時（論理縦幅 669pt）に全主要画面の下部CTAボタン・利用規約同意チェック・キーボード表示時の入力欄が見切れず操作可能か',
        '会員バーコード・QRコード・主要ダイアログが中央ヒンジ領域で分断されないよう左右ペインまたは余白制御されているか',
        'iOS 27.1以降のSDKでビルドした場合、外側（1398×2034 px）および内側（2007×2853 px）の提出用スクリーンショットが欠損なく生成されているか',
        'Xcode 27 公式シミュレータおよびクラウド実機環境（Remote TestKit等）による検収確認表（iOS-01〜07）をすべて満たしているか',
      ],
      faqs: [
        {
          question: 'iPad対応（Universalアプリ）をすでに済ませている場合も、iPhone Duo向けの確認は必要ですか？',
          answer:
            'はい、確認を推奨します。iPad（論理高768pt〜1024pt以上）と異なり、iPhone Duo展開時は論理縦幅が669ptと低く中央に物理ヒンジ領域が存在するため、iPad用レイアウトを流用しても縦方向のボタン見切れが発生するケースが多々あります。',
        },
        {
          question: '自社に折りたたみ検証端末がないのですが、改修後の表示はどう確認できますか？',
          answer:
            '当社にて Xcode 27 / Android 公式シミュレータ・エミュレータおよびクラウド実機環境（Remote TestKit等）による14項目検収を実施し、各画面のスクリーンショット証跡を「14項目ストア適合・検収確認表」として納品いたします。お客様側で検証端末を購入いただく必要はございません。',
        },
        {
          question: '打ち合わせの時間を取れないのですが、テキストだけで依頼から検収まで完結できますか？',
          answer:
            'はい。Zoom商談不要・メール＆ドキュメント完結フローを採用しており、署名不要の差し入れ型機密保持誓約書PDF送付 → 0円一次コード静的診断 → ストア審査承認後の検収精算まで非同期テキストのみで完結いただけます。',
        },
      ],
    },
    en: {
      badge: 'GATE B · APRIL 2027 APPLE iOS 27 SDK & DUO',
      severity: 'crimson',
      shortTitle: 'iOS 27 SDK & iPhone Duo (669pt Height / UIScene) Migration Guide',
      title:
        'April 2027 iOS 27 SDK Requirements and iPhone Duo Layout and Screenshot Guide',
      metaTitle:
        'April 2027 iOS 27 SDK & iPhone Duo (669pt / UIScene / 1398×2034 & 2007×2853) Guide | AppRescue 2027',
      metaDescription:
        'Engineering guide for April 2027 Apple App Store submissions: iOS 27+ SDK, UIApplicationSceneManifest, 669pt unfolded height CTA clipping fixes, crease safe areas, and 1398×2034 / 2007×2853 screenshots.',
      summary:
        'Starting April 2027, App Store updates must be built with the iOS 27 SDK or later. iPhone Duo screenshots are required only for apps built with the iOS 27.1 SDK or later. Recompiling legacy apps removes compatibility pillarboxes, exposing hardcoded vertical layouts to a 669pt unfolded logical height and center-crease collisions.',
      keyTakeaways: [
        'Migrating to iOS 27+ SDK and UIApplicationSceneManifest unlocks full-screen unfolded rendering and removes legacy compatibility letterboxes.',
        'Unfolded inner logical height drops to 669pt—clipping fixed-coordinate bottom checkout/booking CTAs unless wrapped in adaptive scroll or split-pane containers.',
        'For apps built with the iOS 27.1 SDK or later, App Store Connect requires dedicated outer (1398×2034 px) and inner (2007×2853 px) iPhone Duo screenshots.',
      ],
      sections: [
        {
          id: 'uiscene-and-letterbox-removal',
          eyebrow: '01 / UISCENE & LETTERBOX REMOVAL',
          heading: 'Why Recompiling With iOS 27 SDK Removes Legacy Letterbox Protection',
          paragraphs: [
            'Apps still relying on legacy AppDelegate window initialization and UIRequiresFullScreen=true are letterboxed on unfolded displays until recompiled against iOS 27+ SDK with UIApplicationSceneManifest.',
          ],
          codeBlock: {
            label: 'ios/App/Info.plist — Adopting UIApplicationSceneManifest',
            language: 'xml',
            code: `<key>UIApplicationSceneManifest</key>
<dict>
  <key>UIApplicationSupportsMultipleScenes</key>
  <false/>
</dict>`,
          },
        },
        {
          id: '669pt-height-and-crease-safe-area',
          eyebrow: '02 / 669PT HEIGHT & CREASE COLLISION',
          heading: 'Fixing 669pt Bottom-CTA Clipping and Center-Crease Barcode Distortion',
          paragraphs: [
            'With only 669pt of vertical height when unfolded, fixed Y-offset buttons designed for 852pt+ tall phones disappear below the fold. Splitting member barcodes and booking forms into left/right panes avoids physical crease distortion.',
          ],
        },
        {
          id: 'screenshot-resolutions-and-verification',
          eyebrow: '03 / SCREENSHOT SPECS & VERIFICATION',
          heading: '1398×2034 & 2007×2853 Assets Verified via Official Simulator + Cloud Devices',
          paragraphs: [
            'OpenHealth generates compliant 1398×2034 (outer) and 2007×2853 (inner) App Store Connect screenshots and verifies every screen through our 14-point checklist using Xcode 27 / Android official simulators & emulators and cloud real-device environments (such as Remote TestKit).',
          ],
        },
      ],
      checklistTitle: '5-Point iOS 27 SDK & iPhone Duo Engineering Checklist',
      checklist: [
        'Archived with Xcode 27 / iOS 27+ SDK with UIApplicationSceneManifest enabled',
        'All primary CTAs reachable at 669pt unfolded logical height including keyboard presentation',
        'Barcodes, QR codes, and key inputs positioned clear of the center hinge axis',
        '1398×2034 (outer) and 2007×2853 (inner) iPhone Duo screenshots generated and verified when using the iOS 27.1 SDK or later',
        'Passed all iOS checkpoints via Xcode 27 official simulator and cloud real-device environments',
      ],
      faqs: [
        {
          question: 'Does iPad Universal support guarantee zero layout bugs on iPhone Duo?',
          answer:
            'Not automatically. iPads provide 768pt–1024pt+ height without a center crease, whereas unfolded iPhone Duo provides 669pt vertical height with a center hinge axis.',
        },
        {
          question: 'Do we need to ship physical foldable test hardware to OpenHealth?',
          answer:
            'No. Verification runs on Xcode 27 / Android official simulators & emulators plus cloud real-device environments (Remote TestKit, etc.), documented in a 14-point store acceptance checklist.',
        },
        {
          question: 'Can we complete the entire audit and rescue without Zoom meetings?',
          answer:
            'Yes. From our 1-way Confidentiality Pledge PDF and ¥0 static code triage to post-approval invoicing, everything completes asynchronously via email and documents.',
        },
      ],
    },
  },
  {
    slug: 'google-play-tier-3-adaptive-ready',
    order: '03',
    publishedAt: '2026-12-16',
    updatedAt: '2026-12-16',
    readingMinutes: 8,
    targetTags: ['Google Play Tier 3', 'Adaptive ready', 'AndroidManifest', 'ViewModel State'],
    ja: {
      badge: 'GATE C · 2027年4月〜 Google Play 更新提出ブロック',
      severity: 'cobalt',
      shortTitle: 'Google Play 大画面品質 Tier 3（Adaptive ready）Android改修実務',
      title:
        '2027年4月 Google Play 大画面品質 Tier 3（Adaptive ready）未達による更新ブロックと Android 改修実務',
      metaTitle:
        '2027年4月 Google Play 大画面品質 Tier 3（Adaptive ready）更新ブロック対策とAndroid改修手順 | AppRescue 2027',
      metaDescription:
        '2027年4月適用のGoogle Play大画面品質Tier 3（Adaptive ready）未達アプリの更新提出制限の範囲（未更新アプリは削除対象外である事実整理）と、screenOrientation撤廃・ViewModel開閉状態保持・マルチウィンドウ改修を解説。',
      summary:
        '2027年4月より、Google Play Consoleでは大画面・折りたたみ品質基準「Tier 3（Adaptive ready）」および大画面スクリーンショット要件を満たさない標準アプリのアップデート提出が制限されます。本稿では「既存公開アプリの扱い」に関する正確な事実整理と、AndroidManifestの画面固定解除・開閉時の入力データ保持（ViewModel / rememberSaveable）・マルチウィンドウ対応の具体実装を解説します。',
      keyTakeaways: [
        '事実整理：2027年4月を過ぎても「未更新のまま公開維持する既存アプリ」がストアから削除・非公開化されるわけではありません。ただし、4月以降に緊急バグ修正・API変更・機能更新を提出する際には Tier 3 適合が必須ゲートとなります。',
        'AndroidManifest.xml に残った screenOrientation="portrait" や resizeableActivity="false" を削除するだけでは不十分で、端末開閉（Configuration Change）で Activity が再生成された際に入力フォームや決済状態が消えない設計が求められます。',
        'targetSdk 35以上（Android 15/16+ 大画面仕様）への引き上げと同時に、マルチウィンドウ（50:50 / 70:30 分割）でのクラッシュ・黒帯ゼロを検証する必要があります。',
      ],
      sections: [
        {
          id: 'tier-3-enforcement-scope',
          eyebrow: '01 / ACCURATE ENFORCEMENT SCOPE',
          heading: 'Play Console「更新提出ブロック」の正確な適用範囲と影響を受ける法人アプリ',
          paragraphs: [
            '一部の憶測記事で「4月に未対応アプリがGoogle Playから一斉削除される」といった誤解が見られますが、正確には新規公開および既存アプリの「アップデート提出（Release submission）」に対するゲートです。今後一切更新予定のない凍結アプリはそのまま残りますが、会員証・予約・EC・業務アプリのように「OS不具合修正」「決済SDK更新」「キャンペーンURL変更」が年1回以上発生する運用中アプリでは、未対応のまま4月を迎えると緊急パッチすら出せなくなる実務リスクが生じます。',
            '特に2019〜2023年頃に開発された法人アプリは「スマートフォン縦画面固定（portrait lock）」で作られている割合が極めて高く、大画面・折りたたみ端末上で左右に黒帯（レターボックス）が出るため Tier 3 未達と判定されます。',
          ],
          bullets: [
            '制限される操作：2027年4月以降の Play Console 本番／公開トラックへの新規アップデート提出（Tier 3 未達および大画面スクショ未整備の標準アプリ）',
            '削除されないもの：アップデートを行わず現状のまま配信継続している既存公開バージョン',
            '要注意ケース：外部決済API・プッシュ通知証明書・WebView接続先変更など、期限付きの緊急アップデートが必要になった際に即座にリリースできなくなる事態',
          ],
        },
        {
          id: 'manifest-unlock-and-state-retention',
          eyebrow: '02 / MANIFEST UNLOCK & STATE RETENTION',
          heading: 'screenOrientation="portrait" 撤廃と、開閉時の Activity 再生成ステート保持',
          paragraphs: [
            'Tier 3（Adaptive ready）適合の第1歩は、AndroidManifest.xml 内の全 Activity から android:screenOrientation="portrait" および android:resizeableActivity="false" を撤廃し、全域レンダリングを有効化することです。',
            'しかしロックを外した瞬間に顕在化するのが「画面開閉時のデータ消失バグ」です。折りたたみ端末を開閉すると screenSize / smallestScreenWidthDp の変化により Activity が破棄・再生成されます。Activity のメンバ変数に予約日時・フォーム入力値・通信中フラグを持たせている旧設計では、ユーザーが画面を広げた瞬間に初期画面へリセットされます。必ず Jetpack ViewModel + SavedStateHandle（Compose の場合は rememberSaveable）へ状態を退避させる必要があります。',
          ],
          codeBlock: {
            label: 'AndroidManifest.xml ＆ Kotlin ViewModel — 縦画面ロック解除と開閉ステート保持の実装例',
            language: 'kotlin',
            code: `// 1. AndroidManifest.xml: 各 <activity> から下記2属性を撤廃
//    android:screenOrientation="portrait"  <-- 削除
//    android:resizeableActivity="false"    <-- 削除（デフォルト true へ）

// 2. BookingViewModel.kt: 端末開閉（Activity再生成）＆プロセス再生成を跨いで入力状態を保持
class BookingViewModel(
    private val savedState: SavedStateHandle
) : ViewModel() {

    val customerNote: StateFlow<String> =
        savedState.getStateFlow(KEY_CUSTOMER_NOTE, initialValue = "")

    val selectedSlotId: StateFlow<String?> =
        savedState.getStateFlow(KEY_SELECTED_SLOT, initialValue = null)

    fun updateCustomerNote(text: String) {
        savedState[KEY_CUSTOMER_NOTE] = text
    }

    fun selectSlot(slotId: String) {
        savedState[KEY_SELECTED_SLOT] = slotId
    }

    companion object {
        private const val KEY_CUSTOMER_NOTE = "customer_note"
        private const val KEY_SELECTED_SLOT = "selected_slot_id"
    }
}`,
          },
        },
        {
          id: 'multi-window-and-camera-insets',
          eyebrow: '03 / MULTI-WINDOW & VERIFICATION',
          heading: 'マルチウィンドウ（50:50 / 70:30）リサイズ検証と公式エミュレータ＋クラウド実機検収',
          paragraphs: [
            'Tier 3 では全画面展開だけでなく、タブレットや折りたたみ端末でのマルチウィンドウ（画面分割 50:50 および 70:30）リサイズ時にクラッシュや文字重なり、ソフトウェアキーボード表示時の入力欄隠れ（WindowInsets）が起きないことも確認項目に含まれます。また QR コード読取カメラ画面を持つアプリでは、CameraX 等で回転角・プレビュー比率が歪まないかの確認が重要です。',
            '株式会社OpenHealthでは、Xcode 27 / Android 公式シミュレータ・エミュレータおよびクラウド実機環境（Remote TestKit等）による14項目検収（Android項目 AND-01〜07）を通じて、黒帯解消・状態保持・マルチウィンドウ・Play Console 大画面スクリーンショット基準充足までを一括検証します。',
          ],
        },
      ],
      checklistTitle: 'Google Play Tier 3（Adaptive ready）適合の5項目エンジニアリング確認リスト',
      checklist: [
        'build.gradle(.kts) の compileSdk / targetSdk が Google Play 現行必須 API レベル（35以上）へ引き上げられクリーンビルドできるか',
        'AndroidManifest.xml 内の全 Activity から screenOrientation="portrait" 等の方向固定および resizeableActivity="false" が撤廃されているか',
        '折りたたみ展開時およびタブレット横画面で左右の黒帯（レターボックス）が発生せず、固定 dp 幅レイアウトが崩れないか',
        'フォーム入力・予約選択・決済画面の途中で端末開閉（Configuration Change）を行っても入力値とスクロール位置が保持されるか',
        'マルチウィンドウ（50:50 / 70:30）リサイズ時のクラッシュゼロ、および Play Console 大画面用スクリーンショット登録による品質警告解消を確認したか',
      ],
      faqs: [
        {
          question: '2027年4月までに改修しないと、今 Google Play に出ているアプリは強制削除されますか？',
          answer:
            'いいえ、未更新のまま公開している既存アプリが削除されることはありません。ただし、2027年4月以降に不具合修正や仕様変更のアップデートを Play Console へ提出する際に Tier 3 要件未達だとリリースがブロックされます。',
        },
        {
          question: 'iOS版（iPhone Duo対応）とAndroid版（Tier 3対応）をまとめて一括で引き継げますか？',
          answer:
            'はい。年間保守12ヶ月セット時の両OS初期費用 248,000円〜（単発改修のみの場合は 398,000円〜・いずれも税別／着手金0円・ストア審査承認および14項目ストア適合・検収確認完了後の検収後払い）にて、iOS・Android双方のビルド復旧から提出用スクリーンショット作成・審査承認まで一括代行いたします。',
        },
        {
          question: '社内エンジニアが基幹開発で多忙なため、該当改修だけ切り出して外注（OEM）できますか？',
          answer:
            'はい、ソフトウェアベンダー様やWeb制作会社様からの黒子（OEM）切り出しに多数対応しております。Zoom商談不要・Git PR（変更差分）納品と14項目ストア適合・検収確認表の提出のみでスムーズに完結可能です。',
        },
      ],
    },
    en: {
      badge: 'GATE C · APRIL 2027 GOOGLE PLAY TIER 3',
      severity: 'cobalt',
      shortTitle: 'Google Play Large Screen Tier 3 (Adaptive Ready) Android Migration',
      title:
        'April 2027 Google Play Large Screen Quality Tier 3 (Adaptive Ready): Update Block Scope & Android Engineering Guide',
      metaTitle:
        'April 2027 Google Play Tier 3 (Adaptive Ready) Update Block & Android Migration Guide | AppRescue 2027',
      metaDescription:
        'Factually accurate guide to Google Play’s April 2027 Tier 3 (Adaptive ready) update submission gate, removing portrait orientation locks, preserving fold/unfold state with ViewModel, and multi-window testing.',
      summary:
        'Starting April 2027, Google Play Console restricts update submissions for standard apps that fail Large Screen Quality Tier 3 (Adaptive ready) and large-screen screenshot requirements. Existing unupdated apps are not deleted, but any future bug-fix or operational update requires removing portrait locks, eliminating letterboxing, and preserving UI state across fold-unfold configuration changes.',
      keyTakeaways: [
        'Factual scope: Existing unupdated apps remain live on Google Play and are NOT deleted, but new update submissions (including urgent bug fixes) are blocked until Tier 3 requirements are met.',
        'Removing screenOrientation="portrait" and resizeableActivity="false" must be paired with ViewModel / SavedStateHandle (or Compose rememberSaveable) so folding/unfolding does not wipe user form input.',
        'Multi-window split-screen (50:50 and 70:30) and API 35+ targetSdk compatibility are verified via official Android emulators and cloud real-device farms.',
      ],
      sections: [
        {
          id: 'tier-3-enforcement-scope',
          eyebrow: '01 / ACCURATE ENFORCEMENT SCOPE',
          heading: 'Update-Submission Gate vs. Existing Live Listings',
          paragraphs: [
            'Google Play’s April 2027 policy gates update submissions rather than delisting untouched apps. However, active enterprise apps inevitably require API endpoint updates, SDK patches, or bug fixes—making proactive Tier 3 readiness essential before an emergency release is blocked.',
          ],
        },
        {
          id: 'manifest-unlock-and-state-retention',
          eyebrow: '02 / MANIFEST UNLOCK & STATE RETENTION',
          heading: 'Removing Orientation Locks & Preserving State Across Fold/Unfold',
          paragraphs: [
            'Unlocking AndroidManifest activities triggers configuration changes whenever a foldable device transitions between cover and inner displays. Moving transient state out of Activity fields into ViewModel + SavedStateHandle prevents mid-checkout resets.',
          ],
          codeBlock: {
            label: 'BookingViewModel.kt — Preserving form state across foldable configuration changes',
            language: 'kotlin',
            code: `class BookingViewModel(private val savedState: SavedStateHandle) : ViewModel() {
    val customerNote = savedState.getStateFlow("customer_note", "")
    fun updateCustomerNote(value: String) {
        savedState["customer_note"] = value
    }
}`,
          },
        },
        {
          id: 'multi-window-and-camera-insets',
          eyebrow: '03 / MULTI-WINDOW & VERIFICATION',
          heading: '50:50 / 70:30 Split-Screen Verification & 14-Point Store Acceptance',
          paragraphs: [
            'OpenHealth verifies full-canvas rendering, fold/unfold state retention, and 50:50 / 70:30 multi-window resizing using Xcode 27 / Android official simulators & emulators and cloud real-device environments (such as Remote TestKit).',
          ],
        },
      ],
      checklistTitle: '5-Point Google Play Tier 3 Engineering Checklist',
      checklist: [
        'compileSdk and targetSdk upgraded to API 35+ with clean Gradle build',
        'All screenOrientation="portrait" and resizeableActivity="false" attributes removed from AndroidManifest.xml',
        'Zero letterboxing on unfolded foldables and landscape tablets',
        'Form inputs and scroll state preserved across fold/unfold configuration changes',
        'Verified in 50:50 / 70:30 multi-window split-screen with Play Console large-screen screenshots uploaded',
      ],
      faqs: [
        {
          question: 'Are existing unupdated Android apps deleted from Google Play in April 2027?',
          answer:
            'No. Unupdated apps stay live, but Play Console blocks submitting new app updates until Tier 3 adaptive quality and large-screen asset requirements are satisfied.',
        },
        {
          question: 'Can OpenHealth modernize both iOS and Android apps together under post-approval billing?',
          answer:
            'Yes. Our Dual-OS Rescue starts at ¥248,000 initial with a 12-month maintenance bundle (or ¥398,000 one-off, tax excl.) with ¥0 upfront until both stores approve the release and our 14-point acceptance checklist is fulfilled.',
        },
        {
          question: 'Do you support white-label OEM pull-request delivery for software vendors and agencies?',
          answer:
            'Yes. We regularly deliver clean Git PR diffs and 14-point simulator + cloud-device verification evidence asynchronously without requiring Zoom meetings.',
        },
      ],
    },
  },
  {
    slug: 'legacy-flutter-react-native-cordova-takeover',
    order: '04',
    publishedAt: '2026-12-16',
    updatedAt: '2026-12-16',
    readingMinutes: 9,
    targetTags: ['仕様書なし引き継ぎ', 'Flutter / React Native', 'Cordova / 旧Swift', 'App Manager権限'],
    ja: {
      badge: 'TAKEOVER OPS · 前任不在・他社放置アプリの引き継ぎ実務',
      severity: 'emerald',
      shortTitle: '放置アプリ（Flutter / React Native / Cordova / 旧Swift）仕様書なし引き継ぎ実務',
      title:
        '前任開発会社と連絡が取れない放置アプリ（Flutter / React Native / Cordova / 旧Swift）の仕様書なし保守引き継ぎ実務',
      metaTitle:
        '前任不在・仕様書なし放置アプリ（Flutter / React Native / Cordova / Swift）保守引き継ぎ実務 | AppRescue 2027',
      metaDescription:
        '前任の開発会社と連絡が取れない・退職で仕様書がないiOS/Androidアプリ（Flutter・React Native・Cordova・旧Swift）のGradle/CocoaPods経年劣化復旧、パスワード共有不要のApp Manager権限招待、差し入れ型NDAによる引き継ぎ手順を解説。',
      summary:
        '「3〜5年前に外注したアプリの担当者と連絡がつかない」「他社へ保守引き継ぎを相談したら、調査だけで50万〜100万円・2ヶ月と言われた」というご相談が多くの企業様で発生しています。特に Flutter・React Native・Cordova などのクロスプラットフォーム製アプリは、数年間放置されると iOS / Android 双方のビルドツール経年劣化（Version Rot）が重なり、最新環境で1行も変更せずにビルドすること自体が困難になります。本稿では仕様書ゼロから最短5営業日で安全に保守を引き継ぐ実務手順を公開します。',
      keyTakeaways: [
        'クロスプラットフォーム放置アプリの最大の壁はUI改修そのものではなく、AGP 8+（namespace必須化）・JDK 17+・Xcode 27・廃止サードパーティプラグインによる「初期ビルド不能（Version Rot）」です。',
        'Apple ID や Google アカウントの「ID・パスワード直接共有（2段階認証SMSのやり取り）」は不要かつセキュリティ上厳禁です。App Store Connect『App Manager』および Play Console『リリースマネージャー』権限招待のみで安全に代行できます。',
        '当社押印済・貴社署名不要の「差し入れ型機密保持誓約書PDF」とローカル専用静的解析（外部AIへのコード送信ゼロ）により、法務稟議の待ち時間なく0円で引き受け可否を確定できます。',
      ],
      sections: [
        {
          id: 'framework-version-rot',
          eyebrow: '01 / CROSS-PLATFORM VERSION ROT',
          heading: 'Flutter / React Native / Cordova / 旧Swift 放置アプリで起きる典型的なビルド崩壊',
          paragraphs: [
            '数年未更新のソースコードを最新 Mac（Xcode 27）および最新 Android Studio（JDK 17/21・Android Gradle Plugin 8.x）で開くと、フレームワークごとに決まったパターンのビルド崩壊が発生します。これらは手探りで対処すると数週間を浪費しますが、フレームワーク別の移行パスを定型化していれば短期間で解消可能です。',
          ],
          bullets: [
            'Flutter（1.x / 2.x → 3.x移行）：Null Safety 境界、旧 Android Embedding v1 廃止、AGP 8 以降で全プラグインの build.gradle に namespace 指定が必須化されることによるサードパーティ plugin ビルド失敗',
            'React Native（0.6x〜初期0.7x）／Expo：旧 Flipper / Yoga C++ ヘッダが最新 Xcode clang でコンパイル不能になる問題、Hermes 移行、Gradle 8 / JDK 17 非互換ネイティブモジュールの置換',
            'Cordova / Monaca / Ionic：旧 cordova-ios エンジン内の UIWebView シンボル残存（ITMS-90809）、PrivacyInfo.xcprivacy 欠落、Android targetSdk 35+ での SplashScreen / PendingIntent クラッシュ',
            '旧 Swift / Objective-C ネイティブ：Carthage / 古い CocoaPods リポジトリ参照切れ、Storyboard の固定フレーム制約による iPhone Duo 669pt 見切れ',
          ],
          codeBlock: {
            label: 'android/build.gradle — Flutter / RN 旧サードパーティプラグインの AGP 8+ namespace 自動補完例',
            language: 'groovy',
            code: `subprojects { project ->
    project.plugins.withId("com.android.library") {
        project.android {
            // AGP 8+ で namespace 未定義の旧プラグインを AndroidManifest package から安全に補完
            if (namespace == null || namespace.isEmpty()) {
                def manifestFile = project.file("src/main/AndroidManifest.xml")
                if (manifestFile.exists()) {
                    def parsed = new XmlParser().parse(manifestFile)
                    def pkg = parsed.@package
                    if (pkg) {
                        namespace = pkg.toString()
                    }
                }
            }
            compileSdkVersion 35
        }
    }
}`,
          },
        },
        {
          id: 'signing-and-binary-consistency',
          eyebrow: '02 / SIGNING KEY & BINARY CONSISTENCY',
          heading: '「手元のZIPコードが本当にストア公開版と一致しているか」を見極める3点照合',
          paragraphs: [
            '前任者不在の引き継ぎで最も危険なのは、着手金を払った後に「手元のソースコードが公開版より古いバージョンだった」「Androidの署名鍵（Keystore）が紛失していて同一アプリとして上書き更新できない」と判明するケースです。',
            '株式会社OpenHealthではご契約前の STEP 1（無料一次確認）において、①公開ストアの現行バージョン番号・Bundle ID / applicationId とリポジトリ内定義の一致、②Google Play App Signing 有効化有無（有効であれば紛失時も Upload Key リセット申請で救済可能）、③元開発会社との著作権・改変権限上の問題有無を必ず事前検証します。万一コード紛失や外部バックエンドAPI廃止等の致命的欠陥（RED判定）が見つかった場合は、費用0円のまま正直にご報告し無理な定額契約は行いません。',
          ],
        },
        {
          id: 'zero-password-handover-and-nda',
          eyebrow: '03 / ZERO-PASSWORD GOVERNANCE & NDA',
          heading: 'パスワード共有不要のロール招待手順と、署名不要「差し入れ型機密保持誓約書」',
          paragraphs: [
            '非IT事業会社の担当者様から「Appleのログインパスワードや携帯SMS認証番号を渡す必要があるか？」とよくご質問をいただきますが、パスワードの共有は一切不要です。各ストアの公式ロール招待機能を使うことで、決済口座や契約法人の主権限を貴社に100%残したまま、ビルド提出と証明書管理のみを安全に委任いただけます。',
            'また、双方向NDAの法務リーガルチェックに2〜3週間かかる企業様向けに、当社代表取締役印を押印済みの「差し入れ型機密保持誓約書PDF（貴社の署名・押印不要で法的拘束力が発生）」を即日メール送付しております。お預かりしたソースコードは外部コンシューマAIへ一切送信せず、ローカル静的解析環境のみで厳格に取り扱います。',
          ],
          bullets: [
            'App Store Connect：『ユーザーとアクセス』より当社エンジニア用アカウントを【App Manager（Appマネージャー）】ロール（＋証明書作成権限）で招待',
            'Google Play Console：『ユーザーと権限』より対象アプリ限定で【リリースの管理 / ストア掲載情報の管理】権限を招待（Account Owner 権限や売上口座情報の共有は不要）',
            'Zoom商談不要・メール＆ドキュメント完結：招待手順書PDFに画面キャプチャ付きで記載しているため、非エンジニアのご担当者様でも5分で設定完了',
          ],
        },
      ],
      checklistTitle: '仕様書なし・放置アプリ引き継ぎ時の5項目事前確認リスト',
      checklist: [
        'GitHub / GitLab / Bitbucket リポジトリ、または納品時のソースコード一式（ZIP）が存在し、公開中バージョンと整合しているか',
        'Apple Developer Program（年額登録）および Google Play Console の法人オーナーアカウントに貴社側でログイン可能か',
        'Android版の署名方式が Play App Signing 移行済みか、または元の .jks / .keystore ファイルとパスワードが保管されているか',
        'アプリが通信しているバックエンドAPIサーバー／CMS／Firebaseプロジェクトが現在も稼働しておりアクセス権限があるか',
        '元開発会社との開発委託契約上、第三者による保守改修・ソースコード改変が制限されていないか',
      ],
      faqs: [
        {
          question: '手元のZIPファイルの中身が最新コードか分からず、署名鍵の有無も不明なのですが無料で見てもらえますか？',
          answer:
            'はい、まさにその判別を行うのが STEP 1（0円一次コード確認）です。署名不要の差し入れ型機密保持誓約書PDFをお送りした上で、公開中ストア情報との整合性とビルド・署名再現性を無料で診断いたします。',
        },
        {
          question: '改修が完了したあと、毎月の高額な保守契約に縛られることはありますか？',
          answer:
            'いいえ、単発改修のみ（iOS単体198,000円〜／両OS 398,000円〜・税別、検収後払い）でのご発注も歓迎しております。なお、年次OSアップデート追従と月1回（2h）までの軽微修正を含む12ヶ月定額保守（月額29,800円〜）を同時にお申し込みいただく場合は、初期改修費用が iOS 98,000円〜／両OS 248,000円〜 へ圧縮されます。',
        },
        {
          question: 'お預かりしたソースコードが ChatGPT などの外部AIの学習に使われる心配はありませんか？',
          answer:
            '一切ございません。顧客NDA対象コードを外部AIサービスへ送信・入力することは当社ガバナンス規約で完全禁止しており、オフライン／ローカル静的解析CLI（tools/triage_repo.py）およびローカルビルド環境のみで処理いたします。',
        },
      ],
    },
    en: {
      badge: 'TAKEOVER OPS · UNDOCUMENTED LEGACY APPS',
      severity: 'emerald',
      shortTitle: 'Taking Over Undocumented Flutter, React Native, Cordova & Swift Apps',
      title:
        'Taking Over Abandoned & Undocumented Apps (Flutter, React Native, Cordova, Legacy Swift) When the Original Agency Is Gone',
      metaTitle:
        'Undocumented App Maintenance Takeover Guide (Flutter, React Native, Cordova, Swift) | AppRescue 2027',
      metaDescription:
        'Practical enterprise playbook for rescuing undocumented Flutter, React Native, Cordova, and Swift apps: fixing Gradle/CocoaPods version rot, zero-password App Manager role handover, and 1-way NDA static triage.',
      summary:
        'When a cross-platform or native mobile app sits untouched for 3–5 years after an external vendor relationship ends, toolchain version rot (AGP 8+, JDK 17+, Xcode 27, dead plugins) prevents even compiling an unchanged archive. Here is how OpenHealth audits and rescues undocumented codebases in days—with zero upfront fees and zero root-password sharing.',
      keyTakeaways: [
        'Toolchain version rot—AGP 8 namespace rules, Flipper/Yoga C++ breaks on Xcode 27, Cordova UIWebView symbols, and Flutter Null Safety—is resolved systematically via static dependency triage.',
        'Never share Apple ID or Google root passwords or SMS 2FA codes. Official App Store Connect "App Manager" and Play Console app-scoped role invitations keep ownership 100% in your hands.',
        'Our pre-signed 1-way Confidentiality Pledge PDF and strictly local static analysis (zero client NDA code sent to external consumer AI) let triage begin immediately at ¥0.',
      ],
      sections: [
        {
          id: 'framework-version-rot',
          eyebrow: '01 / CROSS-PLATFORM VERSION ROT',
          heading: 'Typical Build Breakages Across Flutter, React Native, Cordova & Legacy Swift',
          paragraphs: [
            'Each legacy stack fails predictably on modern toolchains: Flutter 1.x/2.x plugins lack AGP 8+ namespaces; React Native 0.6x C++ headers fail modern clang; Cordova engines retain deprecated UIWebView symbols and lack PrivacyInfo.xcprivacy.',
          ],
          codeBlock: {
            label: 'android/build.gradle — Auto-backfilling missing AGP 8+ namespaces for legacy plugins',
            language: 'groovy',
            code: `subprojects { project ->
    project.plugins.withId("com.android.library") {
        project.android {
            compileSdkVersion 35
        }
    }
}`,
          },
        },
        {
          id: 'signing-and-binary-consistency',
          eyebrow: '02 / SIGNING KEY & BINARY CONSISTENCY',
          heading: 'Verifying Source Completeness & Play App Signing Before Any Commitment',
          paragraphs: [
            'During STEP 1 (¥0 static triage), we cross-check your Git/ZIP archive version against live store metadata and verify iOS certificates plus Google Play App Signing upload-key reset eligibility. If a fatal blocker (such as a shut-down proprietary backend) is found, we report it honestly at ¥0.',
          ],
        },
        {
          id: 'zero-password-handover-and-nda',
          eyebrow: '03 / ZERO-PASSWORD GOVERNANCE & NDA',
          heading: 'Role-Based Store Access & 1-Way Confidentiality Pledge (Zero-Zoom Async)',
          paragraphs: [
            'Invite our engineering team via App Store Connect (App Manager) and Play Console (Release management)—keeping billing and legal ownership untouched. All client code stays strictly local.',
          ],
        },
      ],
      checklistTitle: '5-Point Undocumented App Handover Readiness Checklist',
      checklist: [
        'Git repository or source archive (ZIP) available matching or close to the live production version',
        'Organization retains login ownership of Apple Developer Program and Google Play Console',
        'Android app uses Play App Signing (allowing upload key reset) or original .keystore + password is stored',
        'Backend APIs / Firebase / CMS endpoints remain operational',
        'Original vendor contract permits third-party maintenance and modification',
      ],
      faqs: [
        {
          question: 'We are not sure whether our ZIP file contains the complete latest source code. Can you check for free?',
          answer:
            'Yes. Under our 1-way signed Confidentiality Pledge PDF, STEP 1 static triage verifies archive completeness and build reproducibility at ¥0.',
        },
        {
          question: 'Is an ongoing monthly retainer mandatory after the rescue update?',
          answer:
            'No. One-off compliance rescue (from ¥198,000 iOS / ¥398,000 Dual-OS, billed post-approval) is available standalone; bundling our 12-month retainer (¥29,800/mo~) lowers initial migration to ¥98,000 iOS / ¥248,000 Dual-OS.',
        },
        {
          question: 'Do you send our proprietary source code to external consumer AI services?',
          answer:
            'Never. Sending NDA client source code to external AI services is strictly prohibited; STEP 1 triage runs locally via our offline static analyzer.',
        },
      ],
    },
  },
  {
    slug: 'itms-90809-uiwebview-privacy-manifest',
    order: '05',
    publishedAt: '2026-12-16',
    updatedAt: '2026-12-16',
    readingMinutes: 8,
    targetTags: ['ITMS-90809', 'UIWebView除去', 'PrivacyInfo.xcprivacy', 'ITMS-91053'],
    ja: {
      badge: 'BINARY & PRIVACY AUDIT · 数年前iOSアプリの審査停止復旧',
      severity: 'cobalt',
      shortTitle: 'ITMS-90809（UIWebView残存）＆ PrivacyInfo.xcprivacy 未対応の復旧ガイド',
      title:
        'ITMS-90809（非推奨UIWebView残存）および PrivacyInfo.xcprivacy 未対応で審査停止した数年前iOSアプリの復旧ガイド',
      metaTitle:
        'ITMS-90809（UIWebView残存）とPrivacyInfo.xcprivacy（ITMS-91053）エラー復旧ガイド | AppRescue 2027',
      metaDescription:
        'ソースコード内にUIWebViewの記述がないのにITMS-90809で拒否される原因（古い静的ライブラリ.a/Pods内のMach-Oシンボル残存）のnm/otool特定コマンド、WKWebView置換、Required Reason API（PrivacyInfo.xcprivacy）対応を解説。',
      summary:
        '4〜6年間アップデートしていなかったiOSアプリを再提出した際、ITMS-90068と並んで最も多く発生するのが「ITMS-90809: Deprecated API Usage（UIWebView残存）」と「ITMS-91053 / ITMS-91061（PrivacyInfo.xcprivacy 未申告・SDK署名不足）」の同時ブロックです。特に自社コードから UIWebView を消したはずなのにアップロードが拒否される場合、古い静的ライブラリ（.a / .framework）内部の Mach-O シンボル検査が不可欠です。',
      keyTakeaways: [
        'Xcode上で全文検索して UIWebView が 0 件でも、古い GoogleAnalytics・AFNetworking・CordovaLib・決済SDK等のコンパイル済みバイナリ（.a）内にシンボルが残っていると ITMS-90809 で機械拒否されます。',
        'nm / otool による Mach-O シンボル走査を行えば、どのサードパーティライブラリが UIWebView を参照しているかを数秒で100%特定できます。',
        'UserDefaults・ファイルタイムスタンプ・システム起動時間等の Required Reason API を呼び出すアプリおよび同梱SDKには、正確な理由コード（CA92.1等）を記載した PrivacyInfo.xcprivacy のバンドルが必要です。',
      ],
      sections: [
        {
          id: 'mach-o-symbol-detection',
          eyebrow: '01 / MACH-O BINARY SYMBOL INSPECTION',
          heading: 'ソース検索でヒットしない「隠れ UIWebView シンボル」を nm / otool で特定する手順',
          paragraphs: [
            'App Store Connect の自動バイナリスキャナは、ソースコードではなくリンク後の実行可能バイナリ（Mach-O）のシンボルテーブルを検査しています。たとえば AFNetworking 2.x/3.x の UIKit 拡張サブスペックや、旧 GoogleAnalytics SDK、旧バージョンの Cordova / 広告SDK / SNSログインSDK が Pods や Vendor フォルダに含まれていると、アプリ本体のコードから一切呼び出していなくても _OBJC_CLASS_$_UIWebView シンボルが残存し ITMS-90809 で即時リジェクトされます。',
            '手当たり次第にライブラリを削除する前に、アーカイブ済みバイナリおよび Pods ディレクトリに対して下記のコマンドを実行し、原因オブジェクトを正確に切り分けます。',
          ],
          codeBlock: {
            label: 'Terminal — Pods / Frameworks / Archive 内の UIWebView シンボル参照元を特定するコマンド',
            language: 'bash',
            code: `# 1. 最終アーカイブの実行バイナリ内に UIWebView シンボルが残っていないか検証（0件なら合格）
nm -u ./build/App.xcarchive/Products/Applications/App.app/App | grep -i "UIWebView"

# 2. Pods や手動導入 .a / .framework のうち、どのライブラリが原因かを一括特定
find ./ios/Pods ./ios/Vendor \\( -name "*.a" -o -name "*.framework" \\) -print0 | \\
  xargs -0 -I {} sh -c 'if nm -Ao "{}" 2>/dev/null | grep -q "UIWebView"; then echo "[DETECTED] {}"; fi'`,
          },
        },
        {
          id: 'wkwebview-migration-pitfalls',
          eyebrow: '02 / WKWEBVIEW MIGRATION PITFALLS',
          heading: 'UIWebView から WKWebView へ置換する際の実務上の注意点（Cookie・JS連携）',
          paragraphs: [
            '自社コードまたは Cordova 画面で実際に UIWebView を使用していた場合、単純にクラス名を WKWebView へ書き換えるだけでは「ログインセッションが切れる」「JavaScript からのネイティブ呼び出しが動かない」「電話番号リンク（tel:）や外部メーラー起動が反応しない」といった退行バグが発生します。',
            'WKWebView は別プロセス（Networking プロセス）で通信を行うため、HTTPCookieStorage.shared と WKHTTPCookieStore 間の Cookie 同期設計、stringByEvaluatingJavaScriptFromString（同期）から evaluateJavaScript / WKScriptMessageHandler（非同期）への移行、および decidePolicyFor navigationAction でのカスタム URL スキーム処理までセットで実装・検収する必要があります。',
          ],
        },
        {
          id: 'privacy-manifest-xcprivacy',
          eyebrow: '03 / PRIVACY MANIFEST (ITMS-91053)',
          heading: 'Required Reason API と PrivacyInfo.xcprivacy の必須申告コード整理',
          paragraphs: [
            'UIWebView を除去してアップロードを通過させた直後に届くことが多いのが、ITMS-91053（Missing API declaration）警告・審査停止です。Apple はフィンガープリント悪用防止のため、UserDefaults や FileManager のファイル更新日時取得など汎用APIの利用理由を PrivacyInfo.xcprivacy で宣言することを義務付けています。',
            'アプリ本体の利用分だけでなく、更新不能な古いサードパーティコードが内部で stat / fstat（FileTimestamp）や systemUptime（SystemBootTime）を呼んでいるケースも多いため、Mach-O 内の API シンボルを静的スキャンしたうえで過不足のない PrivacyInfo.xcprivacy を構成し、電子署名必須リスト対象の有名SDK（Firebase / Alamofire / SDWebImage 等）は Privacy Manifest 同梱版へ適切にアップデートします。',
          ],
          codeBlock: {
            label: 'ios/App/PrivacyInfo.xcprivacy — Required Reason API（UserDefaults CA92.1 等）の最小構成例',
            language: 'xml',
            code: `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>NSPrivacyTracking</key>
  <false/>
  <key>NSPrivacyTrackingDomains</key>
  <array/>
  <key>NSPrivacyCollectedDataTypes</key>
  <array/>
  <key>NSPrivacyAccessedAPITypes</key>
  <array>
    <dict>
      <key>NSPrivacyAccessedAPIType</key>
      <string>NSPrivacyAccessedAPICategoryUserDefaults</string>
      <key>NSPrivacyAccessedAPITypeReasons</key>
      <array>
        <string>CA92.1</string>
      </array>
    </dict>
  </array>
</dict>
</plist>`,
          },
        },
      ],
      checklistTitle: 'ITMS-90809 ＆ PrivacyInfo.xcprivacy 復旧の5項目エンジニアリング確認リスト',
      checklist: [
        '生成アーカイブの Mach-O バイナリに対する nm / otool 検査で UIWebView シンボル参照が完全に 0 件（検収項目 iOS-02 合格）であるか',
        'WKWebView 移行画面においてログイン Cookie 引き継ぎ、JavaScript ブリッジ、tel:/mailto:/外部ブラウザ遷移が正常動作するか',
        'バイナリ内で呼び出されている全 Required Reason API（UserDefaults / FileTimestamp / SystemBootTime / DiskSpace）を抽出し、正当な理由コードを PrivacyInfo.xcprivacy に記載したか',
        'PrivacyInfo.xcprivacy が Xcode の Copy Bundle Resources フェーズに正しく登録され、IPA 内にパッケージングされているか',
        'Apple 指定の署名必須サードパーティ SDK リストに該当する依存ライブラリが、有効な電子署名＆個別マニフェスト同梱バージョンへ更新されているか',
      ],
      faqs: [
        {
          question: 'UIWebView の置換が必要な場合、通常の2027年4月対応プランから追加費用はかかりますか？',
          answer:
            'STEP 1（0円一次コード静的診断）の段階で UIWebView 参照の有無と箇所数を機械判定し、ご契約前に「確定見積もり」として明示いたします。後から想定外の追加費用をご請求することは一切ございません。',
        },
        {
          question: 'WebView 中心で作られた会員証・ECアプリですが、Apple の Guideline 4.2（Minimum Functionality）審査も大丈夫でしょうか？',
          answer:
            '既存公開アプリのアップデートでは新規申請時より実績が考慮されますが、プッシュ通知・ネイティブ会員証表示・生体認証等のネイティブ機能整合と iPhone Duo 669pt 表示崩れ解消を丁寧に行うことで審査リスクを最小化します。万一対象要件で指摘が入った場合も審査承認まで無償で再対応いたします。',
        },
        {
          question: 'まずは自社アプリが今すぐ再提出できる状態かどうかだけ確認する方法はありますか？',
          answer:
            'トップページの「3秒セルフチェック（Live App Store Metadata Inspector）」にアプリ名またはURLを入力いただくと、現在の公開 MinimumOSVersion と最終更新日から再提出ブロック有無をその場で無料確認いただけます。',
        },
      ],
    },
    en: {
      badge: 'BINARY & PRIVACY AUDIT · ITMS-90809 & ITMS-91053',
      severity: 'cobalt',
      shortTitle: 'Fixing ITMS-90809 (Hidden UIWebView) & PrivacyInfo.xcprivacy Rejections',
      title:
        'Recovering Multi-Year Legacy iOS Apps Blocked by ITMS-90809 (Hidden UIWebView Symbols) & Missing PrivacyInfo.xcprivacy',
      metaTitle:
        'Fix ITMS-90809 Hidden UIWebView Symbols & PrivacyInfo.xcprivacy (ITMS-91053) | AppRescue 2027',
      metaDescription:
        'How to pinpoint hidden UIWebView symbols inside legacy static .a / CocoaPods binaries using nm and otool, migrate safely to WKWebView, and configure PrivacyInfo.xcprivacy Required Reason APIs.',
      summary:
        'iOS apps untouched for 4–6 years frequently hit dual App Store Connect rejections: ITMS-90809 (deprecated UIWebView symbols hidden inside prebuilt third-party .a / Pods binaries even when app source code has zero references) and ITMS-91053 (missing PrivacyInfo.xcprivacy Required Reason API declarations).',
      keyTakeaways: [
        'Even if grep finds zero UIWebView strings in your Swift/ObjC files, legacy static archives (old GoogleAnalytics, AFNetworking, CordovaLib, payment SDKs) embed _OBJC_CLASS_$_UIWebView symbols.',
        'Inspecting Mach-O symbol tables with nm and otool isolates the exact offending binary in seconds.',
        'Every Required Reason API call (UserDefaults, FileTimestamp, SystemBootTime, DiskSpace) across app code and bundled SDKs must be declared in PrivacyInfo.xcprivacy.',
      ],
      sections: [
        {
          id: 'mach-o-symbol-detection',
          eyebrow: '01 / MACH-O BINARY SYMBOL INSPECTION',
          heading: 'Pinpointing Hidden UIWebView Symbols Inside Prebuilt Static Libraries',
          paragraphs: [
            'App Store Connect scans compiled Mach-O symbol tables rather than source files. Running nm across your archive and Pods folder immediately reveals which static binary links UIWebView.',
          ],
          codeBlock: {
            label: 'Terminal — Verify zero UIWebView symbols in compiled Mach-O binary',
            language: 'bash',
            code: `nm -u ./build/App.xcarchive/Products/Applications/App.app/App | grep -i "UIWebView"`,
          },
        },
        {
          id: 'wkwebview-migration-pitfalls',
          eyebrow: '02 / WKWEBVIEW MIGRATION PITFALLS',
          heading: 'Preserving Session Cookies & JS Bridges During WKWebView Replacement',
          paragraphs: [
            'Because WKWebView runs out-of-process, session cookies in HTTPCookieStorage must be synchronized with WKHTTPCookieStore, and synchronous JS evaluation must be migrated cleanly to async evaluateJavaScript / WKScriptMessageHandler.',
          ],
        },
        {
          id: 'privacy-manifest-xcprivacy',
          eyebrow: '03 / PRIVACY MANIFEST (ITMS-91053)',
          heading: 'Declaring Required Reason APIs & Updating Signed Third-Party SDKs',
          paragraphs: [
            'Our static triage scans compiled symbols for Required Reason APIs (such as CA92.1 for UserDefaults) and bundles a compliant PrivacyInfo.xcprivacy alongside signed SDK updates.',
          ],
        },
      ],
      checklistTitle: '5-Point ITMS-90809 & Privacy Manifest Engineering Checklist',
      checklist: [
        'Mach-O binary symbol scan (nm -u) confirms 0 UIWebView references (Checklist item iOS-02)',
        'WKWebView cookie sync, JS message handlers, and external URL schemes verified end-to-end',
        'All Required Reason API categories accurately declared in PrivacyInfo.xcprivacy',
        'PrivacyInfo.xcprivacy included in Xcode Copy Bundle Resources build phase',
        'Privacy-impacting third-party SDKs upgraded to signed versions with embedded manifests',
      ],
      faqs: [
        {
          question: 'How do we know upfront whether hidden UIWebView symbols exist in our legacy app?',
          answer:
            'Our STEP 1 static triage (¥0, under a 1-way Confidentiality Pledge PDF) scans all source files and static binaries before quoting, so your fixed post-approval price has zero surprise add-ons.',
        },
        {
          question: 'Can we check our current live App Store metadata right now without registering?',
          answer:
            'Yes—use the Live App Store Metadata Inspector on the AppRescue overview page to check your live MinimumOSVersion and last build date in 3 seconds.',
        },
        {
          question: 'How is functional regression verified after WKWebView migration?',
          answer:
            'We verify all screens and flows via our 14-point store acceptance checklist on Xcode 27 official simulators and cloud real-device environments (such as Remote TestKit) before billing.',
        },
      ],
    },
  },
  {
    slug: 'white-label-multi-app-sdk-migration',
    order: '06',
    publishedAt: '2026-12-16',
    updatedAt: '2026-12-16',
    readingMinutes: 9,
    targetTags: [
      'ホワイトラベル一括移行',
      'Xcode Multi-Target / Flavors',
      'fastlane自動ビルド',
      'B3/B5/B10/B20バンドル',
    ],
    ja: {
      badge: 'MULTI-APP B2B VENDOR · 5〜30本共通基盤の一括SDK移行',
      severity: 'cobalt',
      shortTitle: '複数店舗・共通基盤アプリ（5〜30本）の一括SDK移行とfastlane自動ビルド設計',
      title:
        '共通基盤で複数店舗・医院アプリ（5〜30本）を運用するB2Bベンダーの2027年4月一括SDK移行とfastlane自動ビルド設計',
      metaTitle:
        '共通基盤の複数アプリ（5〜30本）2027年4月一括SDK移行・fastlane自動ビルド設計 | AppRescue 2027',
      metaDescription:
        '同一・派生コードベースで5〜30本の店舗・会員証・業務アプリを運用するB2Bソフトウェアベンダー向けに、Xcode Multi-Target / Android productFlavors の一括MinimumOS 15.0・iOS 27 SDK・Play Tier 3移行とfastlane自動化、B3/B5/B10/B20ボリューム経済性を解説。',
      summary:
        '小売会員証・学習塾・保育連絡帳・施設予約などのホワイトラベル（OEM）基盤で5〜30本の顧客別アプリを運用しているB2Bソフトウェアベンダーにとって、2027年春（ITMS-90068 / MinimumOSVersion 15.0）および2027年4月（iOS 27以降のSDK・iPhone Duoスクリーンショット（iOS 27.1以降のSDKでビルドした場合）／Google Play Tier 3）への対応を「1本ずつ手作業」で行うと、基幹プロダクトの開発速度が数ヶ月間停止します。本稿では共通コア改修＋fastlaneマトリクス自動ビルドによる一括移行設計と、単発比50%以上圧縮するボリュームバンドル経済性を解説します。',
      keyTakeaways: [
        '5〜30本の顧客別アプリを個別リポジトリや手動Xcodeアーカイブで直すと工数が線形爆発しますが、共通コア層（UIScene / 669pt対応 / Android縦固定解除）を1回改修し xcconfig・productFlavors で横展開すれば実働工数を70〜85%削減できます。',
        'iOS 27.1以降のSDKでビルドした場合に必須となるiPhone Duoスクリーンショット（外側 1398×2034 / 内側 2007×2853）および Play Console 大画面アセットも、fastlane + simctl スクリプトでテナント別テーマカラー・ロゴを自動注入して一括生成可能です。',
        '共通基盤（ソース差分10%未満）のベンダー向けボリューム枠（B3 / B5 / B10 / B20）では、10本両OS一括 188万円（1本あたり18.8万円・単発比52%OFF）かつ「審査承認単位での分割検収後払い」に対応しています。',
      ],
      sections: [
        {
          id: 'multi-tenant-velocity-trap',
          eyebrow: '01 / MULTI-TARGET & FLAVOR ARCHITECTURE',
          heading: 'なぜ「1アプリずつの手動改修」がB2Bパッケージベンダーの開発速度を破壊するのか',
          paragraphs: [
            '数年前から顧客企業ごとに Bundle ID（例：jp.clientA.DigitalCardApp, jp.clientB.DigitalCardApp）を分けて配信しているホワイトラベル製品では、導入時期によって「顧客Aは MinimumOS 11.0 のまま3年未更新」「顧客Bは MinimumOS 13.0」「顧客Cだけ個別カスタマイズでブランチが分岐」といった構成ドリフトが必ず発生しています。',
            'この状態で社内エンジニアが1本ずつ Xcode 27 と Android Studio で開き、Podfile更新・UIApplicationSceneManifest追加・669pt見切れ修正・1398×2034 / 2007×2853 スクショ撮影・各顧客の App Store Connect アップロードを手作業で繰り返すと、1本あたり15〜25時間×20本＝300〜500時間が消滅します。解決策は、①設定差分（Bundle ID / API URL / 色・アイコン / 署名Team ID）を .xcconfig と Android productFlavors（または JSON マニフェスト）へ完全分離し、②共通UIコアに対する1回の SDK 27 / Tier 3 適合パッチを全ターゲットへ機械適用するパイプライン化です。',
          ],
          bullets: [
            'iOS 共通化：全ターゲット共通の Base.xcconfig で IPHONEOS_DEPLOYMENT_TARGET = 15.0 および ENABLE_BITCODE = NO を一元強制し、Info.plist の UIApplicationSceneManifest を共通テンプレート化',
            'Android 共通化：main ソースセットの AndroidManifest.xml から screenOrientation="portrait" を一括撤廃し、flavor 別マニフェストへの重複残存を静的検査でゼロ化',
            '差分切り分け：共通コードベースからの乖離が10%未満の標準テナント群と、独自画面を持つ個別フォーク群を STEP 1（無料静的トリアージ）で事前に機械分類',
          ],
        },
        {
          id: 'fastlane-matrix-automation',
          eyebrow: '02 / FASTLANE BATCH BUILD & ASSET PIPELINE',
          heading: 'MinimumOS 15.0 + iOS 27 SDK + Play Tier 3 を一括検証・提出する fastlane 設計',
          paragraphs: [
            '複数テナントのストア提出で最もミスが起きやすいのが「埋め込み NotificationServiceExtension だけ Deployment Target が 12.0 のまま残って ITMS-90068 で弾かれる」「古い静的ライブラリに UIWebView シンボルが残存する（ITMS-90809）」「テナントごとの iPhone Duo 外側・内側スクリーンショット解像度取り違え」の3点です。',
            '下記のように fastlane レーン内でテナント定義配列をループし、アーカイブ直後に IPA 内全 Info.plist の MinimumOSVersion 検査と nm シンボル検査を自動ゲートとして挟むことで、手戻りゼロの連続サブミットが可能になります。',
          ],
          codeBlock: {
            label: 'fastlane/Fastfile — 複数テナント一括 Xcode 27 アーカイブ＆ITMS-90068/90809 事前機械検証レーン例',
            language: 'ruby',
            code: `TENANTS = [
  { scheme: "CardApp_TenantA", bundle_id: "jp.tenanta.membercard", team_id: "A1B2C3D4E5" },
  { scheme: "CardApp_TenantB", bundle_id: "jp.tenantb.membercard", team_id: "F6G7H8J9K0" },
].freeze

platform :ios do
  desc "Batch build & pre-validate all white-label targets for Spring/April 2027 gates"
  lane :rescue_batch_2027 do
    TENANTS.each do |tenant|
      archive_path = "./build/#{tenant[:scheme]}.xcarchive"

      build_app(
        workspace: "WhiteLabelApp.xcworkspace",
        scheme: tenant[:scheme],
        archive_path: archive_path,
        export_method: "app-store",
        xcargs: "IPHONEOS_DEPLOYMENT_TARGET=15.0 ENABLE_BITCODE=NO"
      )

      # 1. 本体および全 .appex の MinimumOSVersion >= 15.0 を機械保証 (ITMS-90068防止)
      sh <<~BASH
        find "#{archive_path}/Products/Applications" -name "Info.plist" -print0 | \\
        xargs -0 -I {} ruby -e '
          ver = %x(/usr/libexec/PlistBuddy -c "Print :MinimumOSVersion" "{}" 2>/dev/null).strip.to_f
          abort("ITMS-90068 risk in {}: \#{ver}") if ver > 0 && ver < 15.0
        '
      BASH

      # 2. Mach-O バイナリ内の隠れ UIWebView シンボル 0件を保証 (ITMS-90809防止)
      sh "! nm -u #{archive_path}/Products/Applications/*.app/* | grep -qi 'UIWebView'"
    end
  end
end`,
          },
        },
        {
          id: 'bulk-oem-economics',
          eyebrow: '03 / B3–B20 BULK ECONOMICS & SPLIT SETTLEMENT',
          heading: 'ホワイトラベル一括救済バンドル（B3 / B5 / B10 / B20）の単価設計と分割検収後払い',
          paragraphs: [
            '自社iOSアプリ（Plates等）開発・AIソフトウェア工学の株式会社OpenHealth（代表取締役・博士：小田 惣也）では、基幹機能の開発に集中したいB2Bソフトウェアベンダー様向けに、共通コードベース（差分10%未満）の複数アプリを一括で引き受ける黒子OEMボリュームバンドルを提供しています。',
            'また、複数クライアント企業名義の Apple Developer / Google Play アカウントへ配信している場合、「1社だけ顧客側のアカウント招待承認が遅れて全体の検収・請求が止まる」事態を防ぐため、アプリ（またはOSバッチ）ごとの審査承認＋Xcode 27 / Android 公式シミュレータ・エミュレータ＋クラウド実機（Remote TestKit等）による14項目検収完了単位での分割検収後払いに対応しています（契約上の損害賠償上限は当該契約の受領済委託料総額・間接損害免責を明文化）。',
          ],
          bullets: [
            'B3 パック（〜3本・税別）：iOS単体 540,000円 ／ 両OS一括 980,000円（移行後の月額OEM一括保守 78,000円・月4h軽微改修込）',
            'B5 パック（〜5本・税別）：iOS単体 780,000円 ／ 両OS一括 1,380,000円（単発計199万円比 約31%OFF ／ 月額OEM一括保守 98,000円）',
            'B10 パック（〜10本・税別）：iOS単体 1,080,000円 ／ 両OS一括 1,880,000円（1本あたり18.8万円・単発計398万円比 約53%OFF ／ 月額OEM一括保守 148,000円）',
            'B20 パック（〜20本・税別）：iOS単体 1,580,000円 ／ 両OS一括 2,480,000円（1本あたり12.4万円・単発計796万円比 約69%OFF ／ 月額OEM一括保守 198,000円）',
            '※個別フォークによりソース差分が10%以上ある派生アプリが含まれる場合も、STEP 1（0円静的診断）で事前に差分率を算出し「＋78,000円/本」等の明確な加算基準をご提示します',
          ],
        },
      ],
      checklistTitle: '複数アプリ共通基盤（5〜30本）一括SDK移行の5項目エンジニアリング確認リスト',
      checklist: [
        '全テナントターゲット（および NotificationService 等の全 App Extension）の IPHONEOS_DEPLOYMENT_TARGET が 15.0 以上に統一されているか',
        '共通 UI コア層で UIApplicationSceneManifest（UIScene）対応と iPhone Duo 展開時（論理高 669pt）の ScrollView / 2ペイン適応が完了しているか',
        'Android 全 productFlavors において screenOrientation="portrait" が除去され、端末開閉時の ViewModel / SavedStateHandle 状態保持が機能するか',
        'iOS 27.1以降のSDKでビルドしたテナント別のiPhone Duo専用スクリーンショット（1398×2034 / 2007×2853）および Play Console 大画面スクリーンショットが欠損なく生成されているか',
        '代表ターゲットおよび差分ターゲットについて Xcode 27 / Android 公式シミュレータ・エミュレータ＋クラウド実機（Remote TestKit等）による14項目検収をクリアしたか',
      ],
      faqs: [
        {
          question: '15本のうち12本は完全同一コードベースですが、3本だけ数年前に個別フォークして独自画面があります。一括見積もり可能ですか？',
          answer:
            'はい、可能です。STEP 1（差し入れ型NDA締結後の0円ローカル静的解析）にてリポジトリ間のファイルハッシュ・AST差分率を自動計測し、共通12本にはボリュームパック、派生3本には差分加算のみを適用した最適な確定見積もりを書面提示いたします。',
        },
        {
          question: '当社（ベンダー）のエンジニアチームへ Git Pull Request（変更差分＋fastlaneスクリプト）として黒子納品してもらえますか？',
          answer:
            'はい、まさに標準の納品形態です。Zoom定例会議不要で、クリーンな Git PR 差分、fastlane 一括ビルド設定、および公式シミュレータ＋クラウド実機（Remote TestKit等）による14項目検収エビデンス一式を非同期で納品いたします。',
        },
        {
          question: 'まずソースコードを渡す前に、設定ファイルだけで概算バンドル区分を判定してもらえますか？',
          answer:
            'はい。面談不要にて、代表アプリの Podfile.lock / Info.plist / build.gradle / AndroidManifest.xml の4ファイル（および対象アプリ本数リスト）をお送りいただくだけで、先行60秒診断として適用可能なバンドル区分をご案内可能です。',
        },
      ],
    },
    en: {
      badge: 'MULTI-APP B2B VENDOR · 5–30 WHITE-LABEL APPS',
      severity: 'cobalt',
      shortTitle: 'Batch 2027 SDK Migration & fastlane Automation for Multi-App B2B Vendors',
      title:
        'April 2027 Batch SDK Migration & fastlane Build Architecture for B2B Vendors Operating 5–30 White-Label Apps',
      metaTitle:
        'White-Label Multi-App (5–30 Apps) April 2027 SDK Migration & fastlane Guide | AppRescue 2027',
      metaDescription:
        'How B2B software vendors managing 5–30 tenant apps migrate Xcode multi-target schemes and Android productFlavors to MinimumOS 15.0, iOS 27 SDK, and Google Play Tier 3 using fastlane and B3/B5/B10/B20 bulk rescue bundles.',
      summary:
        'For vertical B2B software vendors maintaining 5 to 30 white-label store, loyalty, education, or workforce apps on a shared codebase, fixing Spring 2027 (ITMS-90068 / MinimumOS 15.0) and April 2027 (iOS 27 SDK or later, iPhone Duo screenshots for builds using the iOS 27.1 SDK or later, and Google Play Tier 3) manually per app paralyzes core product roadmaps. This guide details single-core patching, fastlane matrix builds, and B3/B5/B10/B20 bulk economics.',
      keyTakeaways: [
        'Patching shared UI/SDK core layers once and parameterizing tenant metadata via .xcconfig and Android productFlavors cuts total engineering hours by 70–85% across 5–30 apps.',
        'Automated fastlane lanes enforce MinimumOSVersion >= 15.0 across all embedded .appex bundles, verify zero UIWebView symbols, and batch-generate iPhone Duo screenshots (1398×2034 and 2007×2853) for builds using the iOS 27.1 SDK or later.',
        'OpenHealth’s B3/B5/B10/B20 white-label bulk bundles (e.g., B10 Dual-OS up to 10 apps for ¥1,880,000—over 50% below per-app pricing) support per-app post-approval split settlement.',
      ],
      sections: [
        {
          id: 'multi-tenant-velocity-trap',
          eyebrow: '01 / MULTI-TARGET & FLAVOR ARCHITECTURE',
          heading: 'Why Manual Per-App Fixes Destroy B2B Vendor Engineering Velocity',
          paragraphs: [
            'White-label fleets accumulate configuration drift across client Bundle IDs and legacy deployment targets (iOS 11–13). Centralizing IPHONEOS_DEPLOYMENT_TARGET=15.0, UIApplicationSceneManifest, 669pt adaptive layouts, and Android Tier 3 orientation unlocks in shared core modules eliminates repetitive manual rebuilds.',
          ],
        },
        {
          id: 'fastlane-matrix-automation',
          eyebrow: '02 / FASTLANE BATCH BUILD & ASSET PIPELINE',
          heading: 'Deterministic fastlane Matrix Validation for ITMS-90068 & Duo Assets',
          paragraphs: [
            'Looping over tenant schemes in fastlane with automated Info.plist MinimumOSVersion assertions and Mach-O nm symbol checks prevents per-tenant App Store Connect upload rejections.',
          ],
          codeBlock: {
            label: 'fastlane/Fastfile — Batch archive and MinimumOSVersion >= 15.0 gate',
            language: 'ruby',
            code: `TENANTS.each do |tenant|
  build_app(
    workspace: "WhiteLabelApp.xcworkspace",
    scheme: tenant[:scheme],
    xcargs: "IPHONEOS_DEPLOYMENT_TARGET=15.0 ENABLE_BITCODE=NO"
  )
end`,
          },
        },
        {
          id: 'bulk-oem-economics',
          eyebrow: '03 / B3–B20 BULK ECONOMICS & SPLIT SETTLEMENT',
          heading: 'White-Label Bulk Rescue Economics (B3 / B5 / B10 / B20) & Split Billing',
          paragraphs: [
            'Operated by OpenHealth Inc. (led by Soya Oda, PhD—shipping first-party iOS apps such as Plates), our bulk OEM packages cover shared-codebase fleets (<10% diff): B3 (up to 3 apps: ¥540k iOS / ¥980k Dual-OS), B5 (up to 5 apps: ¥780k iOS / ¥1.38M Dual-OS), B10 (up to 10 apps: ¥1.08M iOS / ¥1.88M Dual-OS), and B20 (up to 20 apps: ¥1.58M iOS / ¥2.48M Dual-OS), verified via our 14-point official simulator + cloud device checklist and billed per approved batch.',
          ],
        },
      ],
      checklistTitle: '5-Point Multi-App Fleet Migration Engineering Checklist',
      checklist: [
        'All tenant app targets and embedded extensions unified to IPHONEOS_DEPLOYMENT_TARGET >= 15.0',
        'Shared UI core updated for UIScene lifecycle and 669pt unfolded iPhone Duo layouts',
        'All Android productFlavors unlocked from portrait lock with ViewModel state retention',
        'Per-tenant Play Console large-screen assets and, for builds using the iOS 27.1 SDK or later, 1398×2034 and 2007×2853 iPhone Duo screenshots generated',
        '14-point verification completed on Xcode 27 / Android official simulators & cloud devices',
      ],
      faqs: [
        {
          question: 'What if a few tenant apps were forked with custom screens?',
          answer:
            'STEP 1 local static triage measures exact code divergence at ¥0 upfront—applying bulk bundle pricing to shared-core apps (<10% diff) and transparent per-fork add-ons (+¥78,000/app) where needed.',
        },
        {
          question: 'Can OpenHealth deliver changes as clean Git Pull Requests to our internal team?',
          answer:
            'Yes. Zero-Zoom async PR delivery with fastlane build scripts and 14-point verification artifacts is our standard vendor OEM workflow.',
        },
        {
          question: 'What if one client takes weeks to approve their store account invite?',
          answer:
            'We use per-batch post-approval split settlement so approved tenant apps settle cleanly without waiting on a single delayed client account.',
        },
      ],
    },
  },
  {
    slug: 'clinic-dental-pharmacy-app-rescue',
    order: '07',
    publishedAt: '2026-12-16',
    updatedAt: '2026-12-16',
    readingMinutes: 8,
    targetTags: [
      'デジタル診察券・予約アプリ',
      'ITMS-90068 (MinOS 13/15)',
      '受付バーコード折り目対策',
      '患者DB非接触・静的解析',
    ],
    ja: {
      badge: 'MEDICAL & DENTAL VERTICAL · 診察券・予約・お薬手帳アプリ復旧',
      severity: 'crimson',
      authorAttribution:
        '監修・執筆：医療・ヘルスケアソフトウェア開発の株式会社OpenHealth（代表取締役・医師・医学博士：小田 惣也）',
      shortTitle: '歯科・クリニック・調剤薬局の診察券・予約アプリ「更新できない」復旧と引き継ぎ実務',
      title:
        '歯科・クリニック・調剤薬局の診察券・予約アプリが「更新できない」時のストア規約復旧と保守引き継ぎ実務',
      metaTitle:
        '歯科・クリニック・調剤薬局の診察券・予約アプリが更新できない時の復旧・保守引き継ぎ | AppRescue 2027',
      metaDescription:
        '歯科医院・クリニック・医療法人・調剤薬局のデジタル診察券・Web予約・処方箋送信アプリの更新ブロック（MinimumOS 13/15未満・iOS 27 SDK・受付バーコード折り目干渉・Play Tier 3）を患者個人情報DB非接触で復旧する実務ガイド。医師・医学博士代表の株式会社OpenHealth監修。',
      summary:
        '2019〜2023年頃に補助金や単発外注で制作された歯科医院・クリニック・医療法人・調剤薬局の「デジタル診察券・予約・処方箋送信アプリ」において、診療時間変更やWEB予約URL切り替えを反映しようとした際に App Store Connect / Google Play で提出がブロックされる事象が相次いでいます。本稿では株式会社OpenHealth（代表取締役・医師・医学博士 小田 惣也）が、医療機関特有の「受付バーコード読取不全防止」および「患者個人情報DB・電子カルテ非接触での安全なコード引き継ぎ」の実務を解説します。',
      keyTakeaways: [
        '数年未更新の診察券iOSアプリの多くは MinimumOSVersion 11.0〜14.0 のまま放置されており、現行基準（13.0未満提出不可）および2027年春基準（15.0未満 ITMS-90068 拒否）でアップデート提出が停止します（※未更新の公開中アプリが直ちに消えるわけではありません）。',
        '2027年4月必須化の iOS 27+ SDK 再ビルドで互換黒帯が外れると、受付スキャナ用「患者番号バーコード／QR診察券」が中央折り目に重なって読取エラーを起こし、縦幅669pt制限で「予約確定」「処方箋画像送信」ボタンが見切れます。',
        'ストア規約・UI適合改修はアプリ側のフロントエンドソースコードのみで完結するため、本番の患者個人情報データベース（電子カルテ・レセコン・薬歴DB）へ一切アクセスせずに0円静的診断〜改修が可能です。',
      ],
      sections: [
        {
          id: 'clinic-patient-card-update-freeze',
          eyebrow: '01 / CLINIC & PHARMACY APP FAILURE MODES',
          heading: '診察券・処方箋アプリで頻発する「診療時間・予約URLすら更新できない」3つの原因',
          paragraphs: [
            '医療法人・歯科クリニック・調剤薬局の公式アプリは、一度リリースされると3〜5年間バイナリ無更新のまま安定稼働しているケースが珍しくありません。しかし「分院開院の追加」「Web予約システム（Apotool / デンタルX / 各種Web問診等）のURL変更」「プッシュ通知証明書の期限切れ」で久々に更新版を提出しようとした瞬間、3つのストアゲートが同時に立ちはだかります。',
            '第1に MinimumOSVersion 13.0未満（2026年9月〜適用済）および15.0未満（2027年春〜 ITMS-90068）のアップロード拒否、第2に旧WebView・PrivacyInfo.xcprivacy 未申告（ITMS-90809 / 91053）、そして第3に2027年4月から同時適用される Apple iOS 27+ SDK（iPhone Duo対応）および Google Play 大画面品質 Tier 3 更新制限です。',
          ],
          bullets: [
            'デジタル診察券アプリ：古い CocoaPods（ZXing / Firebase旧版等）のリンク切れによる Xcode 27 ビルド失敗',
            'Web予約・Web問診ハイブリッドアプリ：WKWebView セッションCookie消失による「毎回診察券番号の再ログインを求められる」患者クレーム',
            '調剤薬局・処方箋カメラ送信アプリ：Android targetSdk 35+ 権限仕様変更および折りたたみ開閉時のカメラプレビュー歪み・送信途中リセット',
          ],
        },
        {
          id: 'reception-barcode-and-669pt-booking',
          eyebrow: '02 / RECEPTION BARCODE & 669PT SAFE LAYOUT',
          heading: '自動精算機・受付リーダーでの「診察券バーコード折り目反射エラー」と669pt予約ボタン見切れ対策',
          paragraphs: [
            'クリニック受付の定置式バーコードリーダーや自動再来受付機は、画面輝度とバーの等間隔性に敏感です。iOS 27+ SDK で再ビルドして左右黒帯保護が解除された際、1次元バーコード（CODE128 / NW-7 / JAN）やQRコードが iPhone Duo 展開画面の中央（物理ヒンジ軸）を跨いで描画されると、折り目の specular 反射により受付で読み取れず窓口渋滞を招きます。',
            'さらに展開時の論理縦幅は 669pt しかないため、診察券画像の下に固定配置された「次回予約を取る」「処方箋を撮影して送る」ボタンが画面外へ押し出されます。展開時は左ペインに純白余白（Quiet Zone）を確保した診察券カード、右ペインにスクロール可能な予約・通知導線を分離する設計が医療現場での最適解です。',
          ],
          codeBlock: {
            label: 'PatientCardAdaptiveView.swift — 受付リーダー読取用の左ペインQuiet Zone確保と669pt対応例',
            language: 'swift',
            code: `struct PatientCardAdaptiveView: View {
  @Environment(\\.horizontalSizeClass) private var sizeClass
  let patientCode: String

  var body: some View {
    Group {
      if sizeClass == .regular {
        // iPhone Duo 展開時 (669pt高): 中央ヒンジを避けて左ペインに診察券バーコードを固定
        HStack(alignment: .top, spacing: 24) {
          PatientBarcodeCard(code: patientCode)
            .padding(20)
            .background(Color.white) // Quiet Zone (反射・背景干渉防止)
            .clipShape(RoundedRectangle(cornerRadius: 14))
            .frame(maxWidth: .infinity)

          ScrollView {
            ClinicBookingActionsPane() // 669pt高でも「予約確定」「処方箋送信」まで確実に到達
          }
          .frame(maxWidth: .infinity)
        }
        .padding(20)
      } else {
        ScrollView {
          VStack(spacing: 16) {
            PatientBarcodeCard(code: patientCode)
            ClinicBookingActionsPane()
          }
          .padding(16)
        }
      }
    }
  }
}`,
          },
        },
        {
          id: 'zero-pii-medical-governance-and-oem',
          eyebrow: '03 / ZERO-PII GOVERNANCE & DENTAL/MEDICAL WEB OEM',
          heading: '患者個人情報DB・電子カルテ非接触の「ゼロPII改修」と、医療・歯科Web制作会社との黒子OEM連携',
          paragraphs: [
            '医療機関の理事長先生・事務長様から最も多くいただく懸念が「外部へアプリ改修を依頼する際、患者様の個人情報（氏名・診察券番号・受診履歴）に触れられるのではないか」という医療情報セキュリティ上の論点です。',
            '株式会社OpenHealth（代表取締役・医師・医学博士 小田 惣也）では医療情報システムの安全管理に関する実務知見に基づき、本番の患者データベースや電子カルテ連携サーバーの認証情報・実データを一切お預かりしない「ゼロPII（個人情報非接触）改修プロトコル」を徹底しています。お預かりするのはフロントエンドのアプリソースコード（Git/ZIP）とダミー検証アカウントのみであり、ソースコード自体も署名不要の「差し入れ型機密保持誓約書PDF」提出後、外部AIへの送信を完全遮断したローカル環境のみで静的解析します。',
            'また、全国の歯科医院・クリニックのHPを制作・運用されている医療特化Web制作会社様向けに、クライアント窓口は制作会社様のまま直販価格の20%OFF（iOS単体 158,400円〜／両OS 318,400円〜・検収後払い）でネイティブ改修・公式シミュレータ＋クラウド実機（Remote TestKit等）による14項目検収を代行する黒子OEM提携（または紹介手数料20%還元）も承っております。',
          ],
        },
      ],
      checklistTitle: 'クリニック・歯科・薬局アプリ復旧時の5項目セキュリティ＆検収確認リスト',
      checklist: [
        '本番の患者個人情報（PII）・電子カルテDB・薬歴データへ一切アクセスせず、ダミー検証IDのみで全画面のビルド・UI検証が完結しているか',
        '本体およびプッシュ通知 Extension の MinimumOSVersion が 15.0 以上に統一され、ITMS-90068 / ITMS-90809 が解消されているか',
        'iPhone Duo 展開時（669pt高）に診察券バーコード／QRコードが中央折り目に掛からず、十分な白い余白（Quiet Zone）が確保されているか',
        'Web予約・Web問診・処方箋送信画面で端末開閉（Configuration Change）やキーボード表示を行っても入力内容とログインCookieが維持されるか',
        'Xcode 27 / Android 公式シミュレータ・エミュレータ＋クラウド実機（Remote TestKit等）による14項目検収およびストア審査承認を確認したか',
      ],
      faqs: [
        {
          question: '数年前にアプリを作った制作会社が廃業（またはアプリ事業撤退）しており仕様書がありませんが引き継げますか？',
          answer:
            'はい、引き継ぎ可能です。医療法人様・薬局様名義の Apple Developer / Google Play アカウントと納品時のソースコード（ZIPまたはGit）が残っていれば、Zoom面談不要・0円の一次コード静的診断で復旧可否と確定見積もりをご提示いたします。まずは設定ファイル4点のみの先行60秒診断からも開始いただけます。',
        },
        {
          question: '医療・歯科専門のWeb制作会社ですが、顧問先クリニックから相談された放置アプリを黒子（OEM）でお願いできますか？',
          answer:
            'はい。現役医師が代表を務める医療ソフトウェア開発法人として、医療広告ガイドラインや院内運用を踏まえた黒子OEM（直販の20%OFF卸・顧客不可侵条項付きMOU）または20%紹介パートナーシップの双方に対応しております。',
        },
        {
          question: '費用はいつ発生しますか？審査に通らなかった場合のリスクが心配です。',
          answer:
            '事前調査（STEP 1）は完全0円、改修着手金も0円です。Xcode 27 / Android 公式シミュレータ＋クラウド実機による14項目検収と各ストアの審査承認をご確認いただいた後の「完全検収後払い」ですので、直らなかったのに費用だけ発生するリスクはございません。',
        },
      ],
    },
    en: {
      badge: 'MEDICAL & DENTAL VERTICAL · PATIENT CARD & BOOKING APPS',
      severity: 'crimson',
      authorAttribution:
        'Authored by OpenHealth Inc. Healthcare & Mobile Engineering (Representative Director: Soya Oda, MD, PhD)',
      shortTitle: 'Rescuing Blocked Clinic, Dental & Pharmacy Patient-Card Apps (Zero-PII Protocol)',
      title:
        'Store Compliance Recovery & Zero-PII Maintenance Handover for Clinic, Dental & Pharmacy Patient-Card Apps',
      metaTitle:
        'Clinic, Dental & Pharmacy Patient-Card App Store Recovery & Handover Guide | AppRescue 2027',
      metaDescription:
        'How clinics, dental practices, and pharmacies resolve MinimumOSVersion < 13.0/15.0 (ITMS-90068), iPhone Duo 669pt reception barcode crease distortion, and Play Tier 3 blocks with zero access to patient PII databases. Authored by Soya Oda, MD, PhD.',
      summary:
        'Digital patient-card, appointment, and prescription-upload apps built for clinics, dental offices, and pharmacies 3–6 years ago frequently hit App Store Connect and Google Play blocks when updating clinic hours or booking URLs. Authored by OpenHealth Inc. (Representative Director: Soya Oda, MD, PhD), this vertical guide covers reception barcode crease safety, 669pt layout fixes, and strictly Zero-PII static code handover.',
      keyTakeaways: [
        'Legacy clinic apps pinned to MinimumOSVersion 11.0–14.0 face upload blocks (<13.0 active now; <15.0 ITMS-90068 in Spring 2027) plus April 2027 iOS 27 SDK and Google Play Tier 3 gates.',
        'Splitting 1D/QR patient check-in barcodes into a dedicated high-contrast left pane prevents physical hinge-crease optical scan failures at clinic reception desks.',
        'Zero-PII protocol: UI/SDK modernization requires only client-side app source code and mock test IDs—never touching production patient databases, EMRs, or prescription records.',
      ],
      sections: [
        {
          id: 'clinic-patient-card-update-freeze',
          eyebrow: '01 / CLINIC & PHARMACY APP FAILURE MODES',
          heading: 'Why Routine Clinic Schedule or Booking URL Updates Suddenly Fail Submission',
          paragraphs: [
            'Untouched clinic and pharmacy apps accumulate MinimumOSVersion < 15.0 blocks, deprecated WebView/Privacy Manifest gaps, and Android portrait-lock restrictions that surface the moment an operational update is submitted.',
          ],
        },
        {
          id: 'reception-barcode-and-669pt-booking',
          eyebrow: '02 / RECEPTION BARCODE & 669PT SAFE LAYOUT',
          heading: 'Preventing Reception Barcode Crease Scan Failures & 669pt Booking Clipping',
          paragraphs: [
            'Positioning patient check-in barcodes clear of the iPhone Duo center hinge with a pure-white quiet zone guarantees reliable optical scanning while keeping appointment and prescription-upload CTAs scrollable within 669pt height.',
          ],
          codeBlock: {
            label: 'PatientCardAdaptiveView.swift — Crease-free reception barcode split pane',
            language: 'swift',
            code: `HStack(alignment: .top, spacing: 24) {
  PatientBarcodeCard(code: patientCode)
    .padding(20)
    .background(Color.white)
  ScrollView { ClinicBookingActionsPane() }
}`,
          },
        },
        {
          id: 'zero-pii-medical-governance-and-oem',
          eyebrow: '03 / ZERO-PII GOVERNANCE & MEDICAL WEB AGENCY OEM',
          heading: 'Zero-PII Local Static Triage & White-Label OEM for Medical/Dental Web Agencies',
          paragraphs: [
            'Led by physician-engineer Soya Oda, MD, PhD, OpenHealth performs local read-only static triage under a 1-way Confidentiality Pledge PDF without ever accessing production patient PII or EMR servers, and offers 20%-off white-label OEM rescue for dental and medical Web agencies.',
          ],
        },
      ],
      checklistTitle: '5-Point Healthcare App Security & Store Acceptance Checklist',
      checklist: [
        'Zero access to production patient PII, EMR, or prescription databases (mock test accounts only)',
        'Main app and push notification extensions aligned to MinimumOSVersion >= 15.0',
        'Patient check-in barcodes and QR codes isolated from center hinge crease with white quiet zone',
        'Booking WebViews and prescription camera flows retain session cookies and state across fold/unfold',
        'Verified across all 14 checkpoints on Xcode 27 / Android official simulators & cloud real devices',
      ],
      faqs: [
        {
          question: 'Do you ever need access to our clinic’s patient database or electronic medical records?',
          answer:
            'Never. Store SDK and foldable UI compliance operates strictly on client-side application source code and dummy staging credentials.',
        },
        {
          question: 'Can medical or dental Web agencies outsource client clinic app fixes under white-label OEM?',
          answer:
            'Yes. We offer 20%-off white-label OEM wholesale (from ¥158,400 iOS / ¥318,400 Dual-OS) with strict client non-compete protection, or a 20% referral commission.',
        },
        {
          question: 'When are fees billed?',
          answer:
            'STEP 1 static triage is ¥0, and STEP 2 rescue fees are billed strictly after store approval and 14-point checklist verification.',
        },
      ],
    },
  },
  {
    slug: 'web-agency-native-app-oem-guide',
    order: '08',
    publishedAt: '2026-12-16',
    updatedAt: '2026-12-16',
    readingMinutes: 8,
    targetTags: [
      'Web制作会社 黒子OEM',
      '卸価格20%OFF (¥158,400〜)',
      '紹介手数料20%還元',
      '顧客不可侵条項MOU',
    ],
    ja: {
      badge: 'WEB AGENCY OEM · アプリ部門ゼロでの黒子収益化モデル',
      severity: 'emerald',
      shortTitle: 'Web制作会社が自社アプリエンジニアゼロで顧問先の放置アプリ改修を黒子OEM収益化する実務',
      title:
        'Web制作会社・エージェンシーが自社アプリエンジニアゼロで「顧問先の放置iOS/Androidアプリ改修」を黒子OEM収益化する実務ガイド',
      metaTitle:
        'Web制作会社向け 顧問先の放置iOS/Androidアプリ改修・黒子OEM収益化ガイド | AppRescue 2027',
      metaDescription:
        'ネイティブアプリ部門を持たないWeb制作会社・デジタルエージェンシーが、顧問先企業の2027年4月以降のアプリ更新提出に関する相談を断らずに収益化する黒子OEM卸（直販20%OFF・iOS 158,400円〜・検収後払い）と紹介20%還元スキーム、顧客不可侵MOUを解説。',
      summary:
        '2027年春・4月の Apple / Google 両ストア新要件（ITMS-90068・iOS 27 SDK・iPhone Duo・Google Play Tier 3）が迫るなか、数年前に別ベンダーで公式アプリを作った事業会社が最初に相談を持ちかけるのは「毎月定例で顔を合わせている顧問Web制作会社・EC運用エージェンシー」です。本稿では、社内に Swift / Kotlin / Flutter エンジニアを1人も抱えていないWeb制作会社が、炎上リスク・持ち出しキャッシュゼロでアプリ改修と継続保守を収益化する黒子OEM実務を公開します。',
      keyTakeaways: [
        '顧問先からの「昔作ったアプリが更新できない」という相談を『うちはWeb専門なので』と断ると、アプリ改修を入口に他社開発ベンダーへWeb・EC保守ごとリプレイスされる防衛上のリスクが生じます。',
        '案件ごとに選べる対称2スキーム：【スキームA 黒子OEM卸】直販価格の20%OFF（iOS単体 158,400円〜／両OS 318,400円〜・検収後払い）で仕入れ自由に値付け、または【スキームB トスアップ紹介】丸投げで成約額の20%を紹介手数料として受取。',
        'パートナー基本覚書（MOU）に「登録顧客への直接営業禁止・Web制作/広告領域への不可侵条項」を明文化し、Zoom会議不要の非同期ドキュメント連携で制作ディレクターの工数を奪いません。',
      ],
      sections: [
        {
          id: 'why-clients-ask-web-agencies-first',
          eyebrow: '01 / ACCOUNT DEFENSE & REVENUE OPPORTUNITY',
          heading: 'なぜ2027年4月前に「顧問Web制作会社」へアプリの相談が集まるのか',
          paragraphs: [
            '地域有力小売・ホテル観光・不動産・B2Bメーカー・専門サービス企業の多くは、2019〜2023年頃にキャンペーンや補助金で公式iOS/Androidアプリを開発したものの、当時の受託システム会社とはすでに保守契約が切れています。いざApp Store Connectから警告メールが届いたり管理画面でエラーが出た際、社内に情シス専任者がいないクライアントは「一番信頼しているWeb制作会社のディレクター」に相談します。',
            'このときWeb制作会社が陥るジレンマは2つです。①断れば総合システム会社がアカウントに入り込みWebリニューアルまで奪われるリスクがあり、②かといって仕様書のない放置アプリを個人フリーランスへ安易に外注すると、ビルド不能（Version Rot）で頓挫し制作会社側が責任を被ることになります。だからこそ「事前コード調査0円・ストア審査承認まで請求0円（完全後払い）」の専門OEMラインを背後に持つことが最強のアカウント防衛策になります。',
          ],
        },
        {
          id: 'scheme-a-oem-vs-scheme-b-referral',
          eyebrow: '02 / SCHEME A (20% OFF WHOLESALE) VS. SCHEME B (20% REFERRAL)',
          heading: '案件ごとに選択可能な2大連携モデル：スキームA（黒子OEM卸）とスキームB（20%紹介還元）',
          paragraphs: [
            '自社iOSアプリ（Plates等）開発・AIソフトウェア工学の株式会社OpenHealth（代表取締役・博士：小田 惣也）では、パートナー制作会社様の体制やクライアント関係値に合わせて、案件単位で下記2スキームを自由に使い分けていただけます。経済条件はどちらも「直販標準価格の20%相当がパートナー様の確定利益ベース（または自由上乗せ）」となる完全対称設計です。',
          ],
          bullets: [
            '【スキームA：黒子OEM卸モデル（貴社名義・自由値付けで高粗利確保）】クライアント ⇔ 貴社 ⇔ OpenHealth（黒子再委託）。OEM固定卸価格（税別・直販比20%OFF）：保守12ヶ月セット初期 iOS 78,400円〜・両OS 198,400円〜（単発時 iOS 158,400円〜・両OS 318,400円〜）／ 月額OEM保守 23,840円〜。貴社からクライアント様への販売価格は 30万〜50万円＋月額5〜8万円等で自由に設定でき、1案件あたり15万〜30万円超の粗利と継続保守マージンを確保いただけます（着手金0円・審査承認後の検収後払いのため貴社の先行キャッシュアウトは0円、提案時はOpenHealth名義ゼロの白ラベル1枚診断PDFを0円作成）。',
            '【スキームB：トスアップ紹介モデル（PM工数ゼロ・丸投げ）】クライアント ⇔ OpenHealth が直接契約（事前調査0円・検収後払い）。ディレクション工数を一切かけたくない案件に最適で、成約・検収完了時にご請求金額の 20% を紹介手数料として貴社へお支払いします（Web制作・広告領域への顧客不可侵を覚書で保証）。',
          ],
          codeBlock: {
            label: 'OEMパートナー粗利シミュレーション例（スキームA・顧問先1社の両OS改修＋年間保守を組み込んだ場合）',
            language: 'yaml',
            code: `client_proposal_by_agency:
  initial_dual_os_rescue_price: "¥498,000 (税別・制作会社様のクライアント提示額例)"
  monthly_app_retainer_addon:   "¥49,800/月 × 12ヶ月 = ¥597,600"
  total_1st_year_revenue:       "¥1,095,600"

openhealth_oem_wholesale_cost:
  step1_static_code_triage:     "¥0 (差し入れ型NDA付・不成立時コスト0円)"
  step2_dual_os_wholesale:      "¥318,400 (ストア審査承認＆14項目検収後の後払い)"
  step3_monthly_oem_wholesale:  "¥39,840/月 (両OS保守卸) × 12ヶ月 = ¥478,080"

agency_net_gross_profit:
  first_year_net_margin:        "¥299,120 / 1顧問先あたり (アプリエンジニア採用費・固定費 ¥0)"`,
          },
        },
        {
          id: 'non-compete-mou-and-async-delivery',
          eyebrow: '03 / NON-COMPETE MOU & ZERO-ZOOM WORKFLOW',
          heading: '「顧客不可侵条項」入りパートナー覚書（印紙税0円PDF）と、ディレクター負荷ゼロの非同期進行',
          paragraphs: [
            '制作会社様が外部技術パートナーを使う際に最も警戒される「紹介したクライアントへ裏から直接営業されるのではないか」「Web改修案件まで奪われるのではないか」という懸念を排除するため、当社の『AppRescue パートナー基本覚書（MOU）』では、①スキームA登録顧客への直接営業・直接契約の禁止（顧客不可侵）、および②Web制作・EC構築・広告運用領域での競合行為禁止と貴社優先推薦を条項として明記しています（賠償責任上限も受領報酬額範囲内で明確化・電子PDF締結により印紙税0円）。',
            '実務進行も完全非同期（Zero-Zoom）です。まずは本ページの「3秒無料照合」に顧問先アプリ名を入力して『1枚技術照合シートURL』を発行し、クライアントの定例会で「4月以降の更新提出に必要な対応を、提携技術チームが無料で診断します」と画面を見せるだけで提案が完了します。',
          ],
        },
      ],
      checklistTitle: 'Web制作会社が顧問先アプリ案件を安全にOEM受注するための5項目確認リスト',
      checklist: [
        '3秒メタデータ照合シート（diagnosis?id=...）で顧問先iOSアプリの MinimumOSVersion と最終更新日を事前確認したか',
        'クライアント手元に過去の納品ソースコード（ZIPまたはGit）と Apple / Google ストアオーナー権限が残っているか（不明な場合は設定ファイル4点またはSTEP 1無料調査で判別可）',
        '案件の関与度に応じて「スキームA（20%OFF黒子卸・自社値付け）」と「スキームB（丸投げ・20%紹介手数料）」のどちらを使うか選択したか',
        '顧客不可侵条項入りのパートナー基本覚書（または個別差し入れ型NDA）を電子PDFで取り交わしたか',
        '納品時の検収基準を「Xcode 27 / Android 公式シミュレータ・エミュレータ＋クラウド実機（Remote TestKit等）による14項目検収＋ストア審査承認」としてクライアントと合意したか',
      ],
      faqs: [
        {
          question: 'Webディレクターにアプリ開発の専門知識が全くなくてもスキームA（黒子OEM）で進行できますか？',
          answer:
            'はい、問題ございません。クライアント様へそのまま転送できる「ストア権限招待5分マニュアルPDF」「設定ファイル抽出手順」「一次コード診断書」「14項目ストア適合・検収確認表」をすべてテキスト＆ドキュメントで納品するため、専門用語の通訳負荷は発生しません。',
        },
        {
          question: '顧問先のソースコードを預かって調査してもらった結果、古すぎて改修不能（RED判定）だった場合に調査費は請求されますか？',
          answer:
            'いいえ、STEP 1（一次コード静的診断）でバックエンド廃止等の理由により定額改修対象外（RED判定）となった場合も、調査費用は完全0円です。制作会社様が赤字や持ち出しを被ることは一切ございません。',
        },
        {
          question: 'まだ具体的な案件はないのですが、先にパートナー基本覚書（OEM卸単価表）だけ締結しておくことは可能ですか？',
          answer:
            'はい、大歓迎です。事前登録費用やノルマは一切ございません。あらかじめ覚書と卸価格表をお手元に置いていただくことで、顧問先から突然アプリの相談が来た際に即日で提案・見積もりが可能になります。',
        },
      ],
    },
    en: {
      badge: 'WEB AGENCY OEM · WHITE-LABEL & 20% REFERRAL PLAYBOOK',
      severity: 'emerald',
      shortTitle: 'White-Label Native App OEM & 20% Referral Playbook for Web Agencies',
      title:
        'How Web & Digital Agencies Monetize Legacy Client iOS/Android App Compliance via White-Label OEM—With Zero In-House Mobile Engineers',
      metaTitle:
        'Web Agency White-Label Mobile App OEM (20% Off Wholesale / 20% Referral) Guide | AppRescue 2027',
      metaDescription:
        'Turn client April 2027 mobile app emergencies into risk-free agency margin: Scheme A 20%-off white-label OEM wholesale (from ¥158,400 iOS, billed post-approval) vs. Scheme B 20% referral commission with strict client non-compete MOU.',
      summary:
        'When non-tech enterprises hit Spring/April 2027 App Store and Google Play update blocks on apps built years ago, they ask their monthly Web/Shopify agency first. Saying "we don’t do native apps" invites full-stack competitors into your client account. Here is how Web agencies use OpenHealth’s Zero-Zoom white-label OEM engine to capture high-margin app rescue and recurring retainers with zero upfront risk.',
      keyTakeaways: [
        'Protect core Web retainers by answering client mobile emergencies under your own brand instead of ceding the account to external dev shops.',
        'Symmetric choice per deal: Scheme A (20%-off white-label wholesale: iOS from ¥158,400 / Dual-OS from ¥318,400 / Retainer from ¥23,840/mo, billed post-approval) or Scheme B (zero-PM referral paying 20% commission).',
        'Protected by a strict Client Non-Compete MOU clause prohibiting direct solicitation and keeping all Web/SEO/ad work exclusively with your agency.',
      ],
      sections: [
        {
          id: 'why-clients-ask-web-agencies-first',
          eyebrow: '01 / ACCOUNT DEFENSE & REVENUE OPPORTUNITY',
          heading: 'Why Clients Bring Broken Mobile Apps to Their Web Agency Ahead of April 2027',
          paragraphs: [
            'Enterprises whose original app vendor relationship lapsed turn to their trusted Web agency director first. Backstopping your team with a ¥0-triage, post-approval-billed OEM specialist eliminates both churn risk and freelance project fires.',
          ],
        },
        {
          id: 'scheme-a-oem-vs-scheme-b-referral',
          eyebrow: '02 / SCHEME A (WHOLESALE) VS. SCHEME B (20% REFERRAL)',
          heading: 'Scheme A (20%-Off White-Label Wholesale) vs. Scheme B (20% Referral Commission)',
          paragraphs: [
            'Operated by OpenHealth Inc. (led by Soya Oda, PhD—shipping first-party iOS apps such as Plates), agencies choose per deal between white-label wholesale (marking up freely to retail enterprise rates) or hands-off referral.',
          ],
          codeBlock: {
            label: 'Symmetric OEM Partner Economics (Tax Excl. · Post-Approval Billing)',
            language: 'yaml',
            code: `scheme_a_white_label_wholesale:
  ios_bundle_initial: "¥78,400 (20% off ¥98,000 direct 12-mo bundle)"
  ios_single_spot:    "¥158,400 (20% off ¥198,000 direct spot)"
  dual_os_spot:       "¥318,400 (20% off ¥398,000 direct spot)"
  monthly_retainer:   "from ¥23,840/mo (20% off ¥29,800/mo)"
  dual_os_retainer:   "¥39,840/mo (20% off ¥49,800/mo) × 12 = ¥478,080"
scheme_b_referral_commission:
  payout_rate:      "20% of closed rescue contract value upon store approval"`,
          },
        },
        {
          id: 'non-compete-mou-and-async-delivery',
          eyebrow: '03 / NON-COMPETE MOU & ZERO-ZOOM WORKFLOW',
          heading: 'Contractual Client Non-Compete MOU & Zero-Zoom Async Director Workflow',
          paragraphs: [
            'Our electronic Partner Basic MOU guarantees strict client non-solicitation, caps liability cleanly at fees received, and delivers print-ready STEP 1 static triage reports plus 14-point official simulator + cloud device verification artifacts asynchronously.',
          ],
        },
      ],
      checklistTitle: '5-Point Web Agency OEM Onboarding & Deal Checklist',
      checklist: [
        'Run the 3-second metadata check on your client’s iOS app to generate a 1-page proposal sheet',
        'Confirm whether the client holds source code (Git/ZIP) and store owner login (or start with a 60-sec 4-manifest check)',
        'Select Scheme A (20%-off white-label wholesale) or Scheme B (20% referral commission)',
        'Execute the electronic Partner MOU with explicit Client Non-Compete protection',
        'Deliver store-approved updates backed by our 14-point official simulator + cloud device checklist',
      ],
      faqs: [
        {
          question: 'Do our Web directors need iOS/Android engineering knowledge to manage Scheme A?',
          answer:
            'No. Every step—from role-invite guides and STEP 1 audit sheets to the 14-point acceptance checklist—is delivered as forwardable client-ready documents without Zoom calls.',
        },
        {
          question: 'What if a client’s legacy repository turns out to be unrecoverable during STEP 1?',
          answer:
            'STEP 1 static triage is 100% free (¥0). If a fatal backend blocker (RED verdict) is detected, we report it clearly at zero cost to your agency.',
        },
        {
          question: 'Are there any partner registration fees or minimum quotas?',
          answer:
            'Zero registration fees and zero quotas. You can execute the Partner MOU upfront so wholesale pricing is ready whenever a client asks.',
        },
      ],
    },
  },
  {
    slug: 'admob-storekit-foldable-ui-verification',
    order: '09',
    publishedAt: '2026-12-16',
    updatedAt: '2026-12-16',
    readingMinutes: 8,
    targetTags: [
      'Google AdMob Adaptive Banner',
      'StoreKit 2 / Superwall課金',
      '669ptペイウォール見切れ',
      '14項目シミュレータ＋クラウド実機検収',
    ],
    ja: {
      badge: 'MONETIZATION & UI QA · 広告・課金画面の開閉崩れ＆14項目検収',
      severity: 'crimson',
      shortTitle: '開閉時の AdMob 広告再読込／課金画面（StoreKit・Superwall）見切れ防止と14項目検収',
      title:
        'iPhone Duo・折りたたみAndroid開閉時の AdMob 広告再読込／課金画面（StoreKit・Superwall）見切れ防止と14項目検収基準',
      metaTitle:
        'iPhone Duo・折りたたみ開閉時のAdMob再読込／StoreKit・Superwall課金見切れ対策 | AppRescue 2027',
      metaDescription:
        'iPhone Duo（論理高669pt）や折りたたみAndroidの開閉リサイズ時に発生するGoogle AdMobバナー重なりポリシー違反、StoreKit / RevenueCat / Superwallペイウォールの閉じるボタン・購読規約見切れ（Guideline 3.1.2リジェクト）、決済中ステート消失の防止策と14項目検収基準を解説。',
      summary:
        '広告収益やサブスクリプション課金（IAP）を実装しているアプリを2027年4月の iOS 27+ SDK および Google Play Tier 3 へ移行する際、最も直接的に売上毀損と審査リジェクトを引き起こすのが「開閉リサイズ時の AdMob バナー幅不整合」と「論理高 669pt での課金ペイウォール見切れ」です。本稿では収益導線を守る具体的なリサイズ実装と、公式シミュレータ＋クラウド実機による14項目検収基準を解説します。',
      keyTakeaways: [
        'カバー画面（狭幅）でロードした Google AdMob バナーを展開画面（広幅）へそのまま持ち越す、あるいは逆方向に折りたたむと、バナーが画面端からはみ出してコンテンツと重なり AdMob ポリシー違反（広告配信が停止されるおそれ）および UI 崩れを招きます。',
        '縦長 iPhone（852pt前後）向けに固定レイアウトされた StoreKit / RevenueCat / Superwall の課金画面は、iPhone Duo 展開時の論理縦幅「669pt」で『×（閉じる）』『復元』『自動更新規約または購入ボタン』が見切れ、Apple Guideline 3.1.2 / 2.1 リジェクトの直撃を受けます。',
        'Android 側では Google Play Billing シート表示中または購入直後に端末を開閉（Activity 再生成）した際、Purchase トランザクションの acknowledge 漏れが起きないよう ViewModel / BillingClient シングルトン層で状態保持する必要があります。',
      ],
      sections: [
        {
          id: 'admob-adaptive-banner-resize',
          eyebrow: '01 / ADMOB ANCHORED ADAPTIVE BANNER RELOAD',
          heading: '開閉トランジション時の Google AdMob Adaptive Banner 再計算と Safe Area 制御',
          paragraphs: [
            'Google Mobile Ads SDK の Anchored Adaptive Banner は、リクエスト時点のコンテナ幅（frame.inset(by: view.safeAreaInsets).width）を引数に渡して最適高さを決定します。旧実装の多くは viewDidLoad の1回しか広告サイズを計算していないため、iPhone Duo や折りたたみ Android で画面を開閉すると「展開時に旧幅バナーが中央に浮く」「折りたたみ時に広幅バナーが左右に見切れて下部タブバーに重なる」不具合が発生します。',
            'AdMob 規約では「広告がアプリコンテンツや操作ボタンに重なる配置」および「広告枠の意図しない見切れ」が厳格に禁止されています。UIKit では viewWillTransition(to:with:)（SwiftUI では GeometryReader の幅変化検知＋デバウンス、Compose では BoxWithConstraints）をフックし、有効幅が変わったタイミングでのみ新しい GADAdSize / AdSize を再取得して再ロードする実装が必須です。',
          ],
          codeBlock: {
            label: 'AdaptiveBannerContainerVC.swift — 開閉で有効Safe Area幅が変化した時のみ AdMob バナーを再計算・再読込',
            language: 'swift',
            code: `final class AdaptiveBannerContainerVC: UIViewController {
  private var bannerView: BannerView?
  private var lastLoadedWidth: CGFloat = 0

  override func viewDidAppear(_ animated: Bool) {
    super.viewDidAppear(animated)
    reloadAdaptiveBannerIfNeeded()
  }

  override func viewWillTransition(
    to size: CGSize,
    with coordinator: UIViewControllerTransitionCoordinator
  ) {
    super.viewWillTransition(to: size, with: coordinator)
    coordinator.animate(alongsideTransition: nil) { [weak self] _ in
      self?.reloadAdaptiveBannerIfNeeded()
    }
  }

  private func reloadAdaptiveBannerIfNeeded() {
    let safeFrame = view.frame.inset(by: view.safeAreaInsets)
    let availableWidth = floor(safeFrame.width)
    guard availableWidth > 0, abs(availableWidth - lastLoadedWidth) >= 1.0 else { return }

    lastLoadedWidth = availableWidth
    bannerView?.adSize = currentOrientationAnchoredAdaptiveBanner(width: availableWidth)
    bannerView?.load(Request())
  }
}`,
          },
        },
        {
          id: 'storekit-paywall-669pt-and-billing-state',
          eyebrow: '02 / PAYWALL 669PT CLIPPING & BILLING STATE RETENTION',
          heading: '論理縦幅「669pt」での課金ペイウォール見切れ（Guideline 3.1.2）と Android 決済途中の開閉保持',
          paragraphs: [
            'App Review がサブスクリプション搭載アプリで最も厳しくチェックする箇所の1つがペイウォール画面です。ヒーロー画像・3つの料金プランカード・購入CTA・購入復元リンク・利用規約／プライバシーポリシーを縦一列の非スクロール VStack に詰め込んでいるアプリは、iPhone Duo 展開時（論理高 669pt）に上下がクリップされ、「閉じる（×）ボタンが押せない」または「金額と自動更新条件が見切れる」状態となり Guideline 2.1 / 3.1.2 でリジェクトされます。',
            'ペイウォールは必ず ①上部ヘッダー（閉じる・復元ボタン）を Safe Area 内固定またはオーバーレイ確保、②中央の特典・プラン比較を ScrollView 格納（または展開時のみ左：特典ビジュアル／右：プラン選択＆CTAの2ペイン化）、③下部購入CTAを safeAreaInset(edge: .bottom) で常時到達可能にする構造へ改めます。あわせて Android 版では、Google Play Billing の購入フロー中に端末を開閉して Activity が再生成されても onPurchasesUpdated の受領・acknowledgePurchase が失われないよう、Application スコープまたは ViewModel 層で BillingClient 接続を保持します。',
          ],
        },
        {
          id: '14-point-simulator-and-cloud-device-qa',
          eyebrow: '03 / 14-POINT VERIFICATION STANDARD',
          heading: 'Xcode 27 / Android 公式シミュレータ・エミュレータ＋クラウド実機（Remote TestKit等）による14項目検収',
          paragraphs: [
            '自社iOSアプリ（Plates等）開発・AIソフトウェア工学の株式会社OpenHealth（代表取締役・博士：小田 惣也）では、自社でもサブスクリプション課金搭載ネイティブiOSアプリを App Store で継続運用している知見を活かし、広告枠・課金画面・会員バーコードを含む全主要導線を客観的な14項目基準で検証しています。',
            '具体的には、Xcode 27 / Android 公式シミュレータ・エミュレータ＋クラウド実機（Remote TestKit等）による14項目検収（iOS-01〜07／AND-01〜07）を実施し、カバー画面（1398×2034）・展開画面（2007×2853）・Android 50:50 / 70:30 マルチウィンドウでの実描画キャプチャ証跡を「14項目ストア適合・検収確認表」として提出し、ストア審査承認後にのみ精算を行います。',
          ],
          bullets: [
            '広告検収：カバー ⇄ 展開の往復リサイズ時に AdMob バナーが Safe Area 幅へ追従し、ボタン・タブバーとの重なりが 0 件であること',
            '課金UI検収：論理高 669pt 展開時およびフォント拡大設定時にも、ペイウォールの「×」「購入」「復元」「規約リンク」がすべて見切れずタップ可能であること',
            '決済ステート検収：Sandbox / ライセンステスト環境にて、課金シート表示前後の画面開閉・回転でクラッシュや二重リクエストが発生しないこと',
          ],
        },
      ],
      checklistTitle: '広告・課金（AdMob / StoreKit / Play Billing）搭載アプリの5項目開閉検収リスト',
      checklist: [
        '画面開閉（Scene サイズ変更・Configuration Change）時に AdMob Adaptive Banner が新しい有効幅で再計算され、UI重なり・はみ出しが発生しないか',
        'iPhone Duo 展開時（論理高 669pt）にペイウォールの閉じる（×）ボタン・購入ボタン・復元導線・自動更新規約がすべて到達可能か',
        'Superwall / RevenueCat 等の外部ペイウォールSDKおよび ATT（AppTrackingTransparency）関連SDKが Xcode 27 / PrivacyInfo.xcprivacy 署名要件を満たしているか',
        'Android での購入処理中または購入直後の端末開閉（Activity 再生成）時に BillingClient の購入完了検知・acknowledge 処理が途切れないか',
        'Xcode 27 / Android 公式シミュレータ・エミュレータ＋クラウド実機（Remote TestKit等）による14項目検収と提出用スクリーンショット作成が完了しているか',
      ],
      faqs: [
        {
          question: '古いバージョンの Google-Mobile-Ads-SDK や旧 StoreKit 1（SKPaymentQueue）のまま数年放置されていますが対応できますか？',
          answer:
            'はい。古い Google-Mobile-Ads-SDK は旧 UIWebView シンボル残存や PrivacyInfo.xcprivacy 署名不足の原因にもなるため、STEP 1（0円一次コード静的診断）で現行バージョンと破壊的API変更の影響範囲を特定したうえで、確定見積もり内で最新安定版への引き上げと Adaptive Banner 改修を行います。',
        },
        {
          question: 'Superwall や RevenueCat を使ったリモート設定ペイウォールでも 669pt 見切れ対策は必要ですか？',
          answer:
            'はい。SDK更新に加え、リモートテンプレート側で縦方向スクロールが無効（overflow hidden 固定高）になっていると 669pt 環境で下部CTAが切れるため、SDKリンク更新とテンプレートのレスポンシブ表示検証をセットで実施します。',
        },
        {
          question: '改修によって既存のサブスクリプション契約者の課金状態（レシート引き継ぎ）に影響は出ませんか？',
          answer:
            'Bundle ID / applicationId および App Store Connect / Play Console 上の In-App Purchase 商品IDを一切変更せずにバイナリ適合アップデートを行うため、既存購読ユーザーの契約・自動更新は100%そのまま維持されます。',
        },
      ],
    },
    en: {
      badge: 'MONETIZATION & UI QA · ADMOB, STOREKIT & 14-POINT CHECK',
      severity: 'crimson',
      shortTitle: 'Foldable AdMob Banner Reload, StoreKit/Superwall 669pt Paywall QA & 14-Point Verification',
      title:
        'Preventing AdMob Resize Violations & StoreKit / Superwall Paywall Clipping on iPhone Duo (669pt) & Foldable Android',
      metaTitle:
        'Foldable AdMob Adaptive Reload & StoreKit / Superwall 669pt Paywall QA | AppRescue 2027',
      metaDescription:
        'Engineering guide to reloading Google AdMob adaptive banners across foldable transitions, preventing Guideline 3.1.2 paywall clipping at 669pt unfolded height, retaining Play Billing state, and passing 14-point verification.',
      summary:
        'For monetized apps migrating to April 2027 iOS 27+ SDK and Google Play Tier 3 gates, two regressions directly threaten revenue and review approval: fixed-width AdMob banners overflowing or overlapping controls after fold transitions, and vertical paywalls (StoreKit / RevenueCat / Superwall) clipping purchase CTAs or close buttons at iPhone Duo’s 669pt unfolded logical height.',
      keyTakeaways: [
        'Recalculate Google AdMob Anchored Adaptive Banner width on scene size transitions so banners never clip horizontally or overlap navigation bars.',
        'Wrap fixed vertical paywalls in adaptive scroll or two-pane containers so close (×), restore, subscription disclosures, and purchase CTAs remain reachable at 669pt height (Apple Guideline 3.1.2).',
        'Decouple Android Google Play BillingClient purchase acknowledgement from Activity lifecycle recreation across fold/unfold transitions.',
      ],
      sections: [
        {
          id: 'admob-adaptive-banner-resize',
          eyebrow: '01 / ADMOB ANCHORED ADAPTIVE BANNER RELOAD',
          heading: 'Reloading Anchored Adaptive Banners Cleanly on Foldable Width Transitions',
          paragraphs: [
            'Computing banner width only once in viewDidLoad breaks when transitioning between cover and inner displays. Hooking viewWillTransition (or Compose BoxWithConstraints) keeps ad slots policy-compliant.',
          ],
          codeBlock: {
            label: 'AdaptiveBannerContainerVC.swift — Reload adaptive banner only when safe-area width changes',
            language: 'swift',
            code: `let availableWidth = floor(view.frame.inset(by: view.safeAreaInsets).width)
guard availableWidth > 0, abs(availableWidth - lastLoadedWidth) >= 1.0 else { return }
lastLoadedWidth = availableWidth
bannerView?.adSize = currentOrientationAnchoredAdaptiveBanner(width: availableWidth)
bannerView?.load(Request())`,
          },
        },
        {
          id: 'storekit-paywall-669pt-and-billing-state',
          eyebrow: '02 / PAYWALL 669PT CLIPPING & BILLING STATE RETENTION',
          heading: 'Eliminating Guideline 3.1.2 Paywall Clipping at 669pt & Retaining Billing State',
          paragraphs: [
            'Pinning dismiss/restore controls inside safe areas while making plan cards scrollable (or split-pane when unfolded) prevents App Review rejections, while ViewModel-scoped BillingClient handlers protect mid-purchase fold transitions on Android.',
          ],
        },
        {
          id: '14-point-simulator-and-cloud-device-qa',
          eyebrow: '03 / 14-POINT VERIFICATION STANDARD',
          heading: '14-Point Acceptance Verification via Official Simulators & Cloud Real Devices',
          paragraphs: [
            'Operated by OpenHealth Inc. (led by Soya Oda, PhD—shipping subscription iOS apps such as Plates), every rescue is verified across our 14-point checklist using Xcode 27 / Android official simulators & emulators plus cloud real-device environments (such as Remote TestKit) prior to post-approval invoicing.',
          ],
        },
      ],
      checklistTitle: '5-Point Monetization & Foldable Paywall QA Checklist',
      checklist: [
        'AdMob adaptive banners recalculate width across cover/inner transitions with zero UI overlap',
        'Paywall dismiss (×), purchase CTA, restore link, and renewal terms remain visible at 669pt height',
        'Ad/IAP SDKs updated to signed Xcode 27 & PrivacyInfo.xcprivacy-compliant versions',
        'Android Google Play BillingClient retains pending purchase acknowledgement across Activity recreation',
        'Verified across all 14 checkpoints on Xcode 27 / Android official simulators & cloud real devices',
      ],
      faqs: [
        {
          question: 'Can you upgrade multi-year-old Google Mobile Ads or StoreKit 1 integrations?',
          answer:
            'Yes. STEP 1 local static triage identifies exact SDK versions and required migrations upfront at ¥0 before issuing a fixed post-approval quote.',
        },
        {
          question: 'Will existing active subscribers lose their subscription status after the update?',
          answer:
            'No. Bundle IDs, applicationIds, and in-app product identifiers remain unchanged, preserving 100% of existing subscriber entitlements.',
        },
        {
          question: 'Do we need our own foldable devices to verify ad and paywall rendering?',
          answer:
            'No. We deliver full visual proof via Xcode 27 / Android official simulators & emulators plus cloud real-device environments (Remote TestKit, etc.) in our 14-point acceptance report.',
        },
      ],
    },
  },
  {
    slug: 'app-store-connect-secure-role-handover',
    order: '10',
    publishedAt: '2026-12-16',
    updatedAt: '2026-12-16',
    readingMinutes: 8,
    targetTags: [
      'App Manager最小権限招待',
      '.p8 / Keystore秘密鍵非共有',
      '差し入れ型NDA・外部AI送信ゼロ',
      '設定ファイル先行60秒診断',
    ],
    ja: {
      badge: 'ENTERPRISE SECURITY OPS · 秘密鍵・ID非共有の最小権限委託',
      severity: 'emerald',
      shortTitle: 'Apple IDパスワードや秘密鍵（.p8 / keystore）を渡さずにストア保守を外部委託するセキュリティ実務',
      title:
        'Apple IDパスワードや署名秘密鍵（.p8 / keystore）を渡さずに App Store Connect・Google Play 保守を外部委託するセキュリティ実務',
      metaTitle:
        'Apple IDや秘密鍵（.p8/keystore）を渡さないApp Store Connect・Google Play外部委託セキュリティ実務 | AppRescue 2027',
      metaDescription:
        '情報システム部門・CISO向けに、Apple IDパスワードや無制限.p8 APIキー・Android署名秘密鍵を外部ベンダーへ渡さずに最小権限ロール招待（App Manager / Cloud Managed Signing / Play App Signing）で2027年4月アプリ改修を委託する手順と、設定ファイル4点のみの先行60秒診断を解説。',
      summary:
        '上場企業や中堅事業会社の情報システム部門が他社開発アプリの改修・保守引き継ぎを検討する際、最大の社内稟議ブロッカーとなるのが「外部ベンダーに Apple ID パスワードや .p8 API秘密鍵、Android の本番 Keystore を渡してしまってよいのか」「ソースコードが外部AIに学習されないか」というセキュリティ統制上の懸念です。本稿では、法人オーナー権限と最高秘密鍵を100%自社管理下に置いたまま安全にストア提出まで外部委託する最小権限アーキテクチャを解説します。',
      keyTakeaways: [
        'Apple ID / Google アカウントの「ログインID・パスワード共有」や「2段階認証SMSの転送」は一切不要です。公式のロールベース招待（RBAC）により、法務契約・売上口座・アプリ譲渡権限（Account Holder / Owner）を貴社に完全隔離したまま委託できます。',
        '無制限の Admin 用 .p8 秘密鍵や本番 App Signing 秘密鍵をメール添付で渡す必要もありません。Xcode Cloud-Managed Certificates（自動署名権限）および Google Play App Signing（Google HSM内での本番鍵保護＋Upload Key分離）で安全に運用可能です。',
        'リポジトリ全体の共有稟議に時間がかかる企業様向けに、業務ロジックを一切含まない「設定ファイル4点のみ（Podfile.lock / Info.plist / build.gradle / AndroidManifest.xml）」での先行60秒診断と、外部コンシューマAI送信ゼロの差し入れ型機密保持誓約書PDFを用意しています。',
      ],
      sections: [
        {
          id: 'least-privilege-rbac-and-key-isolation',
          eyebrow: '01 / RBAC & SIGNING KEY ISOLATION',
          heading: 'Account Holder 権限・売上口座・本番署名鍵を100%自社に残す最小権限ロール設計',
          paragraphs: [
            '旧来の慣習で「法人代表の Apple ID とパスワードを Excel に書いて制作会社へ渡す」「全アプリ操作可能な Admin 権限の App Store Connect API キー（.p8）を発行して渡す」運用が見られますが、これらは退任時の権限剥奪が困難であり情報セキュリティ監査上の重大リスクとなります。',
            '現在の App Store Connect および Google Play Console は、外部委託先に対して「対象アプリのビルドアップロードと審査提出に必要な最小権限のみ」を付与し、検収完了後に1クリックで権限解除（またはアップロード鍵のローテーション）ができる設計になっています。',
          ],
          bullets: [
            'App Store Connect 最小権限設定：『ユーザーとアクセス』にて外部エンジニア個人アカウントを【App Manager（または対象アプリ限定の Developer ＋ 証明書アクセスチェック）】で招待。契約同意・税務/銀行口座・アプリ削除/譲渡は Account Holder（貴社のみ）にロックされ操作不能',
            'iOS 署名鍵の非共有化：p12 秘密鍵ファイルをメール送付する代わりに、Xcode の Automatic Signing（Cloud-Managed Distribution Certificate）を利用すれば秘密鍵ファイル自体を人手でやり取りせずにアーカイブ提出が可能',
            'Google Play Console 最小権限設定：『ユーザーと権限』にてアカウント全体ではなく【対象アプリのみ】を選択し、『本番環境へのリリース』『ストア掲載情報の管理』のみ付与（財務データ・注文管理権限はオフ）。Google Play App Signing 有効環境なら本番署名鍵は Google 側 HSM に保護されており、外部委託用 Upload Key のみで安全に提出可能',
          ],
        },
        {
          id: 'manifest-only-60sec-pre-triage',
          eyebrow: '02 / MANIFEST-ONLY 60-SECOND PRE-TRIAGE',
          heading: 'ソースコード稟議の前に「設定ファイル4点のみ（業務ロジック・秘密情報ゼロ）」で行う先行60秒診断',
          paragraphs: [
            '「社内規程上、たとえNDAがあってもソースコード全体（Gitリポジトリ）を外部に出すには情報セキュリティ委員会の承認に2週間かかるが、2027年4月対応の予算取り見積もりだけは今週中に知りたい」という情シス担当者様のために、当社では【設定ファイル4点のみの先行60秒診断】を提供しています。',
            '下記のワンライナーで抽出される4ファイル（Podfile.lock / Info.plist / build.gradle / AndroidManifest.xml）には、貴社独自の業務ロジック（.swift / .kt）も環境変数・APIシークレット（.env / .p8）も一切含まれません。にもかかわらず、MinimumOSVersion・UIRequiresFullScreen・CocoaPods劣化度・targetSdk・Android縦画面ロック箇所の9割を機械判定し、概算費用レンジを即座に算出できます。',
          ],
          codeBlock: {
            label: 'Terminal — 業務ソースコードや .env / .p8 を一切含めず「設定ファイル4種のみ」を抽出する情シス監査用コマンド',
            language: 'bash',
            code: `# リポジトリルートで実行：ソースコード(.swift/.kt)や秘密鍵(.env/.p8/.jks)を完全除外し設定ファイルのみZIP化
find . \\( \\
  -name "Podfile" -o \\
  -name "Podfile.lock" -o \\
  -name "Info.plist" -o \\
  -name "build.gradle" -o \\
  -name "build.gradle.kts" -o \\
  -name "AndroidManifest.xml" -o \\
  -name "pubspec.lock" -o \\
  -name "package.json" \\
\\) -not -path "*/build/*" -not -path "*/Pods/*" -not -path "*/node_modules/*" \\
  | zip -@ apprescue_manifest_only_check.zip

# 中身に業務コードや秘密鍵が含まれていないことを自身の目で一覧確認
unzip -l apprescue_manifest_only_check.zip`,
          },
        },
        {
          id: 'one-way-nda-and-zero-external-ai-governance',
          eyebrow: '03 / 1-WAY NDA & ZERO CONSUMER-AI UPLOAD',
          heading: '署名不要「差し入れ型機密保持誓約書PDF」と、外部AI送信ゼロのローカル静的解析ガバナンス',
          paragraphs: [
            '先行確認後、確定見積もりのための STEP 1（0円一次コード静的診断）へ進む際は、自社iOSアプリ（Plates等）開発・AIソフトウェア工学の株式会社OpenHealth（代表取締役・博士：小田 惣也）より、当社代表取締役印を押印済みの「差し入れ型機密保持誓約書PDF」を即日メール送付いたします。貴社側での双方向NDAリーガルチェック・押印稟議を待たずに法的機密保持義務が発効します（貴社書式の双方向NDA締結にももちろん対応可能です）。',
            'お預かりしたソースコードの解析はすべてオフライン／ローカル読取専用CLI（tools/triage_repo.py）およびローカル Xcode 27 / Android ビルド環境内で完結し、外部のコンシューマAIサービスへのソースコード送信・モデル学習投入や .env / .p8 秘密鍵の読み出しは社内セキュリティ規約で厳格に禁止しています。また業務委託契約（電子注文書PDF・印紙税0円）においても、機密保持・検収完了後の預託データ破棄・損害賠償上限（受領済委託料総額上限・間接損害免責）を明文化し、上場企業の購買基準に適合する透明な契約統治を実現しています。',
          ],
        },
      ],
      checklistTitle: '情報システム部門・セキュリティ監査向けの外部委託5項目チェックリスト',
      checklist: [
        'Apple ID / Google アカウントのパスワード直接共有を行わず、App Store Connect / Play Console の公式ロール招待（対象アプリ限定・財務権限オフ）で権限付与しているか',
        '.p8 Admin APIキーや .keystore 原本の平文メール送付を避け、Cloud-Managed Signing および Google Play App Signing（Upload Key分離）を活用しているか',
        '本番環境の .env・DB接続文字列・決済シークレットキーをリポジトリ共有物から除外（ダミーまたはステージング環境分離）しているか',
        'ソースコード共有前に差し入れ型機密保持誓約書PDF（または双方向NDA）を受領し、「外部AI学習利用禁止・ローカル解析限定・終了後破棄」が明記されているか',
        '検収完了後、不要になった一時招待ロールを1クリックで解除（または定額保守用の最小権限へ変更）する運用手順が定まっているか',
      ],
      faqs: [
        {
          question: '社内規程で「ソースコードを外部へ出す前にセキュリティチェックシートへの回答」が必要ですが対応可能ですか？',
          answer:
            'はい、対応しております。まずはソースコード不要の「設定ファイル4点のみの先行60秒診断」または「公開App Storeメタデータ3秒照合シート」で予算感をご確認いただき、並行して当社押印済の差し入れ型機密保持誓約書PDFとローカル解析ガバナンス説明書をご提出いたします。',
        },
        {
          question: '単発の2027年4月対応が完了した後、付与した App Store Connect / Play Console の招待権限はどうなりますか？',
          answer:
            '単発改修（検収後払い）のみでご契約終了となる場合、ストア審査承認および14項目検収完了後に貴社管理画面から当社アカウントを1クリックで削除（Revoke）いただけます。あわせて当社ローカル検証環境内の預託コード一式も速やかに完全消去いたします。',
        },
        {
          question: '現在 Android アプリが Play App Signing 未移行で手元に .jks（keystore）しかない場合はどうすればよいですか？',
          answer:
            '貴社側の管理PC上で Google Play Console へ Play App Signing 移行（本番鍵のGoogle HSM預託）を実施する5分手順書をご案内いたします。これにより秘密鍵原本を外部へ渡すリスクを最小化しつつ、以降の安全な保守体制へ移行いただけます。',
        },
      ],
    },
    en: {
      badge: 'ENTERPRISE SECURITY OPS · ZERO-PASSWORD & ZERO-KEY HANDOVER',
      severity: 'emerald',
      shortTitle: 'Delegating App Store Connect & Google Play Maintenance Without Sharing Passwords or Private Keys',
      title:
        'Enterprise Security Guide: Outsourcing App Store Connect & Google Play Compliance Without Sharing Apple ID Passwords or Private Keys (.p8 / Keystore)',
      metaTitle:
        'Zero-Password App Store Connect & Google Play Role Delegation Security Guide | AppRescue 2027',
      metaDescription:
        'For enterprise IT & CISOs: delegate April 2027 iOS/Android compliance using least-privilege App Manager invites, Cloud-Managed Signing, Google Play App Signing HSM isolation, 60-second manifest-only pre-triage, and local-only static code audits.',
      summary:
        'Enterprise IT and security teams often hesitate to outsource legacy mobile app updates over fears of sharing root Apple ID credentials, unrestricted .p8 API keys, raw Android keystores, or exposing proprietary source code to consumer AI training. This guide documents least-privilege store RBAC, cloud-managed signing isolation, and manifest-only 60-second pre-triage.',
      keyTakeaways: [
        'Zero root password or SMS 2FA sharing: official App Store Connect (App Manager / app-scoped Developer) and Play Console app-level release permissions keep Account Holder legal/financial authority 100% internal.',
        'Zero raw private-key email attachments: Xcode Cloud-Managed Distribution Certificates and Google Play App Signing HSM isolation eliminate handing over unrestricted .p8 or production signing keys.',
        'Start before full repo clearance via a 60-second manifest-only check (Podfile.lock, Info.plist, build.gradle, AndroidManifest.xml—zero business logic or .env secrets), followed by a 1-way pre-signed Confidentiality Pledge PDF with strictly local static analysis.',
      ],
      sections: [
        {
          id: 'least-privilege-rbac-and-key-isolation',
          eyebrow: '01 / RBAC & SIGNING KEY ISOLATION',
          heading: 'Keeping Account Holder Authority, Banking & Master Signing Keys 100% In-House',
          paragraphs: [
            'Invite external engineers via app-scoped roles without financial or legal transfer privileges, using Xcode automatic cloud-managed signing and Google Play App Signing upload-key separation so access can be revoked in one click post-approval.',
          ],
        },
        {
          id: 'manifest-only-60sec-pre-triage',
          eyebrow: '02 / MANIFEST-ONLY 60-SECOND PRE-TRIAGE',
          heading: '60-Second Pre-Triage Using Only 4 Non-Proprietary Manifest Files',
          paragraphs: [
            'Before full repository approval clears internal security review, extract only dependency and manifest files—zero .swift/.kt business logic and zero .env/.p8 secrets—to determine 90% of Spring/April 2027 blockers immediately.',
          ],
          codeBlock: {
            label: 'Terminal — Package only build manifests (excluding all source code & secrets)',
            language: 'bash',
            code: `find . \\( -name "Podfile.lock" -o -name "Info.plist" -o -name "build.gradle*" -o -name "AndroidManifest.xml" \\) \\
  -not -path "*/Pods/*" -not -path "*/build/*" | zip -@ apprescue_manifest_only_check.zip`,
          },
        },
        {
          id: 'one-way-nda-and-zero-external-ai-governance',
          eyebrow: '03 / 1-WAY NDA & ZERO CONSUMER-AI UPLOAD',
          heading: '1-Way Signed Confidentiality Pledge PDF & Strictly Local Static Analysis',
          paragraphs: [
            'Operated by OpenHealth Inc. (led by Soya Oda, PhD—shipping first-party iOS apps such as Plates), we issue an immediate pre-sealed Confidentiality Pledge PDF, run STEP 1 code triage exclusively offline/locally with zero consumer-AI uploads, purge temporary scan copies after delivery, and cap contractual liability transparently at fees received.',
          ],
        },
      ],
      checklistTitle: '5-Point Enterprise CISO & IT Outsourcing Governance Checklist',
      checklist: [
        'Delegate store access strictly via official RBAC invites (zero root password or 2FA sharing)',
        'Use Xcode Cloud-Managed Signing and Google Play App Signing instead of emailing raw .p8 / master keystores',
        'Exclude production .env files and backend secrets from repository archives',
        'Receive our 1-way pre-signed Confidentiality Pledge PDF guaranteeing zero external consumer-AI code upload',
        'Revoke temporary release roles in one click after 14-point verification and store approval complete',
      ],
      faqs: [
        {
          question: 'Can we get an initial compliance scope estimate before our security board approves sharing source code?',
          answer:
            'Yes. Send just your 4 manifest files (Podfile.lock, Info.plist, build.gradle, AndroidManifest.xml)—containing zero proprietary code—for a free 60-second pre-triage.',
        },
        {
          question: 'What happens to store permissions and repository copies after a one-off rescue finishes?',
          answer:
            'Once store approval and 14-point verification complete, you can revoke our invited user role in one click, and all local audit copies are permanently purged.',
        },
        {
          question: 'Can you also review or sign our enterprise’s mutual NDA if required for STEP 2?',
          answer:
            'Our 1-way Confidentiality Pledge PDF covers STEP 1 immediately with zero delay, and we also review mutual NDAs for formal enterprise engagements.',
        },
      ],
    },
  },
]

export function getAllAppRescueGuides(): readonly AppRescueGuide[] {
  return APP_RESCUE_GUIDES
}

export function getAppRescueGuideBySlug(slug: string): AppRescueGuide | undefined {
  return APP_RESCUE_GUIDES.find((guide) => guide.slug === slug)
}
