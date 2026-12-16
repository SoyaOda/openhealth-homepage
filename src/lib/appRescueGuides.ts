export const APP_RESCUE_GUIDE_SLUGS = [
  'itms-90068-minimum-os-version',
  'ios-27-sdk-iphone-duo-migration',
  'google-play-tier-3-adaptive-ready',
  'legacy-flutter-react-native-cordova-takeover',
  'itms-90809-uiwebview-privacy-manifest',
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
      badge: 'GATE B · 2027年4月〜 Apple 新SDK＆Duo画面必須化',
      severity: 'crimson',
      shortTitle: 'iOS 27 SDK・iPhone Duo（669pt論理高／UIScene）対策とスクショ仕様',
      title:
        '2027年4月必須化 iOS 27 SDK・iPhone Duo（669pt論理高／UIScene必須化）レイアウト崩れ対策と提出スクショ仕様',
      metaTitle:
        '2027年4月 iOS 27 SDK・iPhone Duo（669pt論理高・UIScene・1398×2034/2007×2853）改修ガイド | AppRescue 2027',
      metaDescription:
        '2027年4月からのiOS 27+ SDK必須化に伴うUIApplicationSceneManifest移行、互換黒帯解除後の内側669pt低縦幅による下部ボタン見切れ・中央折り目干渉対策、App Store Connect必須スクショ解像度（1398×2034 / 2007×2853）を解説。',
      summary:
        '2027年4月以降、App Store Connectへ提出するすべての新規アプリおよびアップデートには「Xcode 27 / iOS 27+ SDKでのビルド」と「iPhone Duo専用スクリーンショットの提出」が求められます。最大のリスクは、新SDKで単純に再ビルドした瞬間に旧アプリの「左右黒帯（互換レターボックス）保護」が解除され、展開時の論理縦幅669pt制限による決済・予約ボタン見切れや中央ヒンジ被りが一斉に露呈する点にあります。',
      keyTakeaways: [
        'iOS 27+ SDKで再ビルドし UIApplicationSceneManifest（UISceneライフサイクル）へ移行すると、旧SDK向けの左右黒帯保護が外れフルキャンバス描画へ切り替わります。',
        'iPhone Duo 展開時（7.6型相当）は横幅が広がる一方、利用可能な論理縦幅が「669pt」と近年の縦長iPhone（844〜956pt）より約200pt低くなるため、ScrollView未格納の下部CTAボタンが画面外へ見切れます。',
        'App Store Connect提出には外側カバー画面（1398×2034 px）および内側展開画面（2007×2853 px）の専用スクリーンショット登録が必要です。',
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
            '2027年4月以降のアップデート提出では、バイナリ改修だけでなく App Store Connect メタデータ側でも iPhone Duo 対応スクリーンショット（外側カバーディスプレイ 1398×2034 px ／ 内側展開ディスプレイ 2007×2853 px）の登録が求められます。レイアウトが崩れたままキャプチャを提出すると Guideline 2.1 / 4.0（UI完成度・表示欠損）でのリジェクト要因となります。',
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
        '外側（1398×2034 px）および内側（2007×2853 px）の提出用スクリーンショットが実ビルド描画から欠損なく生成されているか',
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
        'April 2027 Mandatory iOS 27 SDK & iPhone Duo Migration: UIScene Lifecycle, 669pt Height Clipping & Screenshot Specs',
      metaTitle:
        'April 2027 iOS 27 SDK & iPhone Duo (669pt / UIScene / 1398×2034 & 2007×2853) Guide | AppRescue 2027',
      metaDescription:
        'Engineering guide for April 2027 Apple App Store submissions: iOS 27+ SDK, UIApplicationSceneManifest, 669pt unfolded height CTA clipping fixes, crease safe areas, and 1398×2034 / 2007×2853 screenshots.',
      summary:
        'Starting April 2027, all App Store updates must be compiled with Xcode 27 / iOS 27+ SDK and include iPhone Duo screenshots. Recompiling legacy apps removes compatibility pillarboxes, exposing hardcoded vertical layouts to a 669pt unfolded logical height and center-crease collisions.',
      keyTakeaways: [
        'Migrating to iOS 27+ SDK and UIApplicationSceneManifest unlocks full-screen unfolded rendering and removes legacy compatibility letterboxes.',
        'Unfolded inner logical height drops to 669pt—clipping fixed-coordinate bottom checkout/booking CTAs unless wrapped in adaptive scroll or split-pane containers.',
        'App Store Connect requires dedicated outer (1398×2034 px) and inner (2007×2853 px) iPhone Duo screenshots.',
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
        '1398×2034 (outer) and 2007×2853 (inner) App Store Connect screenshots generated and verified',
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
            'はい。両OS一括プラン（398,000円〜・税別／ストア審査承認および14項目ストア適合・検収確認完了までの完全後払い）にて、iOS・Android双方のビルド復旧から提出用スクリーンショット作成・審査承認まで一括代行いたします。',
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
            'Yes. Our Dual-OS Rescue starts at ¥398,000 (tax excl.) with ¥0 upfront until both stores approve the release and our 14-point acceptance checklist is fulfilled.',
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
            'いいえ、単発改修のみ（iOS単体198,000円〜／両OS 398,000円〜・税別、検収後払い）でのご発注も歓迎しております。ご希望の場合のみ、年次OSアップデート追従と月2時間までの軽微修正を含む定額保守（月額29,800円〜）へ任意で移行いただけます。',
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
            'No. One-off compliance rescue (from ¥198,000 iOS / ¥398,000 Dual-OS, billed post-approval) is available standalone; our ¥29,800/mo retainer is completely optional.',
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
]

export function getAllAppRescueGuides(): readonly AppRescueGuide[] {
  return APP_RESCUE_GUIDES
}

export function getAppRescueGuideBySlug(slug: string): AppRescueGuide | undefined {
  return APP_RESCUE_GUIDES.find((guide) => guide.slug === slug)
}
