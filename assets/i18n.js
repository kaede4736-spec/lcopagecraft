/* LCO Pagecraft homepage: one page, four languages (ko / en / ja / zh).
   Korean in index.html is the source. Each row: [Korean as in the page, English, Japanese, Chinese (Simplified)].
   The page is split into "units" (elements that hold text directly); a unit whose Korean matches a row is swapped. */
(function () {
  var LANGS = ['ko', 'en', 'ja', 'zh'];
  var HTML_LANG = { ko: 'ko', en: 'en', ja: 'ja', zh: 'zh-CN' };
  var META = {
    ko: null,
    en: ['LCO Pagecraft · 3D menus, catalogs and proposals that open from a QR code (no monthly fee)',
         'A table QR opens a 3D menu with no app to install. Proposals, catalogs and company profiles become 3D web books that turn like real pages. One-time build, no monthly fee.'],
    ja: ['LCO Pagecraft · QRで開く3Dメニュー・カタログ・提案書制作（月額0円）',
         'テーブルのQRを読み取るだけで、アプリ不要で開く3Dメニュー。提案書・カタログ・会社案内を本のようにめくれる3Dウェブブックに。月額費用なしの一回制作です。'],
    zh: ['LCO Pagecraft · 扫码即开的3D菜单、产品目录与提案书制作（零月费）',
         '扫一下桌上的二维码，无需安装应用即可打开3D菜单。提案书、产品目录、公司介绍都能做成像书一样翻页的3D网页书册。一次制作，没有月费。']
  };

  var ROWS = [
    // nav
    ['구성', 'Features', '構成', '功能'],
    ['QR 메뉴판', 'QR menu', 'QRメニュー', '二维码菜单'],
    ['샘플', 'Samples', 'サンプル', '样例'],
    ['무료 체험', 'Free trial', '無料体験', '免费试用'],
    ['진행 방법', 'How it works', '制作の流れ', '制作流程'],
    ['질문', 'FAQ', 'よくある質問', '常见问题'],
    ['제작 문의', 'Get a quote', '制作のご相談', '咨询制作'],
    // hero
    ['PDF 대신 보내는 3D 웹 책자', 'A 3D web book to send instead of a PDF', 'PDFの代わりに送る3Dウェブブック', '替代PDF发送的3D网页书册'],
    ['PDF는 훑어보고, <br>책은 <b>끝까지</b> <br>넘겨 봅니다',
     'People skim a PDF. <br>They turn a book <br><b>to the last page</b>',
     'PDFは流し読み、<br>本なら<b>最後まで</b><br>めくってもらえます',
     'PDF只会被扫一眼，<br>书却会被<b>翻到最后</b>'],
    ['보내던 PPT·PDF를 링크 하나로 열리는 3D 책자로 바꿔 드립니다. 페이지를 펼치면 그래프가 그려지고, 요약 영상과 원문까지 한 번에 봅니다.',
     'We turn the PPT or PDF you already send into a 3D book that opens from one link. Charts draw themselves as pages open, and a summary video and the original file are right there too.',
     'いつも送っているPPT・PDFを、リンクひとつで開く3Dブックに作り替えます。ページを開くとグラフが描かれ、要約動画と原本までまとめて見られます。',
     '把您平时发送的PPT、PDF做成一个链接就能打开的3D书册。翻开页面，图表随之绘出，摘要视频和原文也能一并查看。'],
    ['내 PDF로 무료 샘플 만들기 →', 'Make a free sample from my PDF →', '自分のPDFで無料サンプルを作る →', '用我的PDF免费生成样例 →'],
    ['완성 샘플 보기', 'See a finished sample', '完成サンプルを見る', '查看成品样例'],
    ['사업 보고서', 'Business report', '事業報告書', '业务报告'],
    ['<span>사업 보고서 열기</span> ↗', '<span>Open business report</span> ↗', '<span>事業報告書を開く</span> ↗', '<span>打开业务报告</span> ↗'],
    ['조명: 밤', 'Light: night', '照明：夜', '灯光：夜'],
    ['전체 화면', 'Full screen', '全画面', '全屏'],
    ['책을 누르거나 ‹ › 로 넘겨 보세요', 'Tap the book or use ‹ › to turn pages', '本をタップするか ‹ › でめくってください', '点击书本或用 ‹ › 翻页'],
    ['파일 <em>1개</em>', '<em>1</em> file', 'ファイル<em>1つ</em>', '<em>1</em>个文件'],
    ['원본 PPT 또는 PDF만 보내 주세요', 'Just send your original PPT or PDF', '元のPPTかPDFを送るだけ', '只需发送原始PPT或PDF'],
    ['링크 <em>1개</em>', '<em>1</em> link', 'リンク<em>1つ</em>', '<em>1</em>个链接'],
    ['휴대폰과 PC에서 같은 주소로 열립니다', 'The same address opens on phone and PC', 'スマホでもPCでも同じURLで開けます', '手机和电脑用同一个网址打开'],
    ['<em>3일</em>부터', 'From <em>3 days</em>', '<em>3日</em>から', '<em>3天</em>起'],
    ['패키지별 작업 기간 3~7일', '3–7 working days depending on the package', 'パッケージにより制作期間3〜7日', '视套餐不同，制作周期3～7天'],
    ['샘플 <em>6종</em>', '<em>6</em> samples', 'サンプル<em>6種</em>', '<em>6</em>种样例'],
    ['QR 메뉴판·제안서·회사소개서·보고서·보장분석·아이 그림책', 'QR menu, proposal, company profile, report, insurance review, kids’ art book', 'QRメニュー・提案書・会社案内・報告書・保障分析・子どもの絵本', '二维码菜单·提案书·公司介绍·报告·保障分析·儿童画册'],
    // 01 features
    ['<span class="pg">01</span>구성', '<span class="pg">01</span>Features', '<span class="pg">01</span>構成', '<span class="pg">01</span>功能'],
    ['받는 분이 끝까지 보게 되는<br>네 가지 장치', 'Four things that keep<br>readers to the end', '最後まで見てもらうための<br>4つのしかけ', '让读者看到最后的<br>四个设计'],
    ['세로 보고서는 좌우로 펼치는 하드커버 책으로, 가로 PPT는 가로 책이나 스프링 제본으로 만듭니다. 비스듬히 놓인 표지에서 시작해 책상 위의 책처럼 넘기고, 마우스로 돌려 볼 수 있습니다.',
     'Portrait reports become hardcover books that open left and right; landscape PPTs become landscape books or spiral-bound pads. It starts from a cover set at an angle, turns like a book on a desk, and can be rotated with the mouse.',
     '縦の報告書は左右に開くハードカバーの本に、横のPPTは横長の本かリング綴じにします。斜めに置かれた表紙から始まり、机の上の本のようにめくれて、マウスで回して見られます。',
     '竖版报告做成左右翻开的精装书，横版PPT做成横版书或线圈装订本。从斜放的封面开始，像桌上的书一样翻页，还能用鼠标旋转查看。'],
    ['영상 보기', 'Watch video', '動画を見る', '观看视频'],
    ['핵심 문구가 한 자씩 나오는 짧은 영상으로 내용을 먼저 요약해 보여 줍니다. 바쁜 분은 영상만 보셔도 흐름이 잡힙니다.',
     'A short video spells out the key lines one by one to sum up the content first. Busy readers get the gist from the video alone.',
     '要点の文字が一字ずつ現れる短い動画で、内容を先に要約して見せます。忙しい方は動画だけで流れがつかめます。',
     '用逐字出现关键语句的短视频先概括内容。忙碌的读者只看视频也能把握脉络。'],
    ['화면 오른쪽 위 ‘영상 보기’ 버튼으로 바로 재생', 'Play it right away with the “Watch video” button at the top right', '画面右上の「動画を見る」ボタンですぐ再生', '点击右上角“观看视频”按钮即可播放'],
    ['페이지 넘김과 같은 흐름으로 이어집니다', 'It follows the same flow as the page turns', 'ページめくりと同じ流れでつながります', '与翻页保持同样的节奏'],
    ['원문 보기', 'View original', '原本を見る', '查看原文'],
    ['원본 슬라이드를 그대로 확대해서 세부 내용까지 확인할 수 있습니다. 다시 만든 화면과 원본을 나란히 확인해 신뢰를 줍니다.',
     'Zoom into the original slides to check every detail. Seeing the rebuilt page next to the original builds trust.',
     '元のスライドをそのまま拡大して細部まで確認できます。作り直した画面と原本を並べて確認でき、信頼につながります。',
     '可直接放大原始幻灯片查看细节。重新制作的页面与原文并排对照，更显可信。'],
    ['원본 PPT·PDF 페이지를 그대로 표시', 'Shows the original PPT or PDF pages as they are', '元のPPT・PDFページをそのまま表示', '原样显示PPT、PDF页面'],
    ['확대해서 작은 글자까지 확인', 'Zoom in to read even the small print', '拡大して小さな文字まで確認', '放大可看清小字'],
    ['고객사 브랜드 색', 'Your brand colors', 'お客様のブランドカラー', '客户品牌色'],
    ['로고와 대표 색을 반영해 자료의 분위기에 맞춥니다. 같은 구성이어도 회사마다 전혀 다른 인상으로 만들어집니다.',
     'Your logo and main colors set the mood of the book. The same layout ends up looking completely different for each company.',
     'ロゴと代表色を反映して資料の雰囲気に合わせます。同じ構成でも会社ごとにまったく違う印象に仕上がります。',
     '融入您的标志和主色调，贴合资料的气质。即使结构相同，每家公司呈现的印象也完全不同。'],
    ['로고·대표 색을 표지부터 버튼까지 적용', 'Logo and colors applied from the cover to the buttons', 'ロゴ・代表色を表紙からボタンまで適用', '标志和主色从封面贯穿到按钮'],
    ['자료 종류별로 색과 구성을 달리 제작', 'Colors and layout tailored to each type of document', '資料の種類ごとに色と構成を変えて制作', '按资料类型定制颜色与结构'],
    ['세로 하드커버 책', 'Portrait hardcover book', '縦型ハードカバーの本', '竖版精装书'],
    ['세로 보고서는 좌우로 펼치는 하드커버 책으로 만듭니다. 책상 위의 책처럼 끌어서 돌려 보고, 펼친 면 전체·왼쪽·오른쪽을 나눠 크게 볼 수 있습니다.',
     'Portrait reports become hardcover books that open left and right. Drag to rotate it like a book on a desk, and view the full spread or just the left or right page up close.',
     '縦の報告書は左右に開くハードカバーの本にします。机の上の本のようにドラッグして回せて、見開き全体・左・右を分けて大きく見られます。',
     '竖版报告做成左右翻开的精装书。像桌上的书一样拖动旋转，可分别放大查看整个跨页、左页或右页。'],
    ['페이지마다 요약 영상을 붙일 수 있습니다', 'A summary video can be added to every page', 'ページごとに要約動画を付けられます', '每一页都可附加摘要视频'],
    ['PC·휴대폰 모두 같은 주소로 열립니다', 'Opens at the same address on PC and phone', 'PCでもスマホでも同じURLで開けます', '电脑和手机用同一个网址打开'],
    // 02 QR menu
    ['<span class="pg">02</span>QR 메뉴판', '<span class="pg">02</span>QR menu', '<span class="pg">02</span>QRメニュー', '<span class="pg">02</span>二维码菜单'],
    ['테이블 QR 한 번이면<br>3D 메뉴북이 펼쳐집니다', 'One scan of the table QR<br>opens a 3D menu book', 'テーブルのQRひとつで<br>3Dメニューブックが開きます', '扫一下桌上的二维码<br>3D菜单书就翻开了'],
    ['한 번만 제작하면 추가 유지비 없이 계속 쓰는 3D 인터랙티브 메뉴판입니다. 손님은 앱을 설치하지 않고, 스마트폰 기본 카메라로 테이블 QR만 비추면 바로 넘겨 봅니다.',
     'An interactive 3D menu you build once and keep using with no upkeep fees. Guests install nothing: they point their phone camera at the table QR and start turning pages.',
     '一度作れば維持費なしで使い続けられる3Dインタラクティブメニューです。お客様はアプリ不要、スマホの標準カメラでテーブルのQRを読み取るだけですぐにめくれます。',
     '一次制作、无需额外维护费即可长期使用的3D互动菜单。顾客无需安装应用，用手机自带相机对准桌上的二维码就能直接翻看。'],
    ['매달 나가는 QR 메뉴판 구독료, 아직도 매달 2~5만 원씩 결제하고 계신가요?', 'Still paying ₩20,000–50,000 every month for a QR menu subscription?', 'QRメニューの月額料金、いまも毎月2〜5万ウォン払っていませんか？', '每月的二维码菜单订阅费，还在每月支付2～5万韩元吗？'],
    ['확대하다가 튕기고 글씨도 잘 안 보이는 무거운 PDF로 손님을 맞고 계신가요?', 'Still greeting guests with a heavy PDF that crashes when zoomed and is hard to read?', '拡大すると落ちて文字も読みにくい重いPDFで、お客様をお迎えしていませんか？', '还在用放大就卡退、字也看不清的笨重PDF迎接顾客吗？'],
    ['월 고정 비용 0원', 'Zero monthly fees', '月額固定費0円', '每月固定费用为零'],
    ['매달 결제하는 구독형 서비스가 아닙니다. 1회 제작 비용만으로 계속 운영됩니다.', 'This is not a subscription. You pay once for the build and keep using it.', '毎月支払うサブスクではありません。一回の制作費だけで使い続けられます。', '不是按月付费的订阅服务。只需一次制作费即可持续使用。'],
    ['앱 설치 없는 빠른 모바일 로딩', 'Fast mobile loading, no app needed', 'アプリ不要、スマホで高速表示', '无需安装应用，手机快速加载'],
    ['스마트폰 기본 카메라로 QR을 비추면 바로 열립니다. 무거운 PDF처럼 용량 부담이나 튕김이 없습니다.', 'Point the phone camera at the QR and it opens. No heavy file size and no crashes like a PDF.', 'スマホの標準カメラでQRを読み取ればすぐ開きます。重いPDFのような容量の負担や強制終了はありません。', '用手机自带相机扫码即可打开，没有PDF那样的文件负担或闪退。'],
    ['터치 한 번으로 주문·예약', 'Order or book in one tap', 'ワンタップで注文・予約', '一键点单·预约'],
    ['대표 메뉴를 누르면 네이버 예약, 배달의민족, 쿠팡이츠, 캐치테이블, 매장 인스타그램으로 바로 연결됩니다.', 'Tap a signature dish to jump straight to Naver Booking, Baemin, Coupang Eats, Catch Table or your Instagram.', '看板メニューをタップすると、Naver予約・配達の民族・Coupang Eats・Catch Table・お店のInstagramへすぐにつながります。', '点击招牌菜即可直接跳转到Naver预约、配达民族、Coupang Eats、Catch Table或门店Instagram。'],
    ['DELUXE 이상', 'DELUXE and up', 'DELUXE以上', 'DELUXE及以上'],
    ['종이책 질감의 3D 페이지 넘김', '3D page turns with a paper-book feel', '紙の本の質感で3Dページめくり', '纸质书质感的3D翻页'],
    ['정적인 화면이 아니라 손끝으로 넘기는 입체 플립북이라, 매장의 고급스러운 분위기를 그대로 전합니다.', 'Not a static screen but a 3D flipbook turned by fingertip, carrying the upscale feel of your venue.', '静止画面ではなく指先でめくる立体フリップブックなので、お店の上質な雰囲気をそのまま伝えます。', '不是静态页面，而是指尖翻动的立体翻页书，原汁原味地传达门店的高级氛围。'],
    ['인쇄용 고해상도 QR 코드 무료 제공', 'Free high-resolution QR code for print', '印刷用の高解像度QRコードを無料でご提供', '免费提供可印刷的高清二维码'],
    ['테이블 텐트, 카운터, 안내 배너에 바로 인쇄해 붙일 수 있는 전용 QR 코드 이미지를 함께 드립니다.', 'You also get a dedicated QR code image ready to print on table tents, counters and banners.', 'テーブルPOP・カウンター・案内バナーにそのまま印刷して貼れる専用QRコード画像もお渡しします。', '同时提供专属二维码图片，可直接印在桌牌、柜台和指示横幅上。'],
    ['이런 분께<br>추천합니다', 'Made for<br>people like', 'こんな方に<br>おすすめです', '推荐给<br>这些客户'],
    ['메뉴판 솔루션 월 구독료를 줄이고 싶은 외식업 사장님', 'Restaurant owners who want to cut monthly menu-app fees', 'メニューサービスの月額料金を減らしたい飲食店オーナー', '想省下菜单系统月费的餐饮店老板'],
    ['잦은 가격·메뉴 변경으로 인쇄비가 부담되는 카페·주점', 'Cafés and bars tired of reprinting menus every time prices change', '価格やメニューの変更が多く、印刷費が負担のカフェ・居酒屋', '价格和菜单常变、印刷费负担重的咖啡馆和酒吧'],
    ['다운로드 없이 바로 열리는 3D 제안서·회사소개서를 보내고 싶은 기업·스타트업', 'Companies and startups that want to send 3D proposals and profiles that open with no download', 'ダウンロード不要ですぐ開く3D提案書・会社案内を送りたい企業・スタートアップ', '想发送免下载即开的3D提案书、公司介绍的企业和初创公司'],
    ['제품 카탈로그·룩북·포트폴리오를 링크 하나로 전하고 싶은 브랜드', 'Brands that want to share a catalog, lookbook or portfolio in one link', '製品カタログ・ルックブック・ポートフォリオをリンクひとつで届けたいブランド', '想用一个链接分享产品目录、Lookbook、作品集的品牌'],
    ['QR 메뉴판 샘플을 직접 넘겨 보세요', 'Flip through the QR menu sample', 'QRメニューのサンプルをめくってみてください', '亲自翻翻二维码菜单样例'],
    ['가상 카페 ‘모노그램 커피’의 10쪽 메뉴북입니다. 책 속 갈색 버튼을 누르면 예약·배달·길찾기 링크가 열립니다.', 'A 10-page menu book for “Monogram Coffee,” a fictional café. Tap the brown buttons in the book to open booking, delivery and directions links.', '架空のカフェ「モノグラム・コーヒー」の10ページのメニューブックです。本の中の茶色いボタンを押すと、予約・デリバリー・道案内のリンクが開きます。', '虚构咖啡馆“Monogram Coffee”的10页菜单书。点击书中的棕色按钮，即可打开预约、外卖和导航链接。'],
    ['<b>QR</b>메뉴판 샘플 열기 →', '<b>QR</b>Open the menu sample →', '<b>QR</b>メニューのサンプルを開く →', '<b>QR</b>打开菜单样例 →'],
    // 03 samples
    ['<span class="pg">03</span>샘플', '<span class="pg">03</span>Samples', '<span class="pg">03</span>サンプル', '<span class="pg">03</span>样例'],
    ['샘플을 직접<br>넘겨 보세요', 'Turn the pages<br>yourself', 'サンプルを<br>めくってみてください', '亲手翻一翻<br>这些样例'],
    ['카페 QR 메뉴판부터 세 회사의 자료, 보험 보장분석, 아이 그림 작품집까지 6가지 샘플입니다. 회사마다 색·서체·사진을 따로 정해 만들었고, 가로·세로 모두 제작합니다. 샘플 속 매장·회사와 수치는 모두 가상이며, 아이 그림책 샘플의 그림과 이름도 샘플용입니다.',
     'Six samples, from a café QR menu to documents for three companies, an insurance coverage review and a child’s art book. Each one has its own colors, fonts and photos, in both landscape and portrait. All shops, companies and figures in the samples are fictional, and the drawings and name in the kids’ art book are for sample use only.',
     'カフェのQRメニューから3社の資料、保険の保障分析、子どもの作品集まで6種類のサンプルです。会社ごとに色・書体・写真を変えて作り、横型・縦型どちらも制作します。サンプル内の店舗・会社・数値はすべて架空で、子どもの作品集の絵と名前もサンプル用です。',
     '从咖啡馆二维码菜单到三家公司的资料、保险保障分析，再到儿童作品集，共6种样例。每份样例的颜色、字体、照片都单独设计，横版竖版均可制作。样例中的门店、公司和数据均为虚构，儿童作品集中的画作和名字也仅作样例使用。'],
    ['세로 · 아이 그림책 · 새 샘플', 'Portrait · Kids’ art book · New', '縦型 · 子どもの絵本 · 新サンプル', '竖版 · 儿童画册 · 新样例'],
    ['아이 그림 3D 책', 'Kids’ art 3D book', '子どもの絵の3Dブック', '儿童画作3D书'],
    ['그림·동시·상장을 한 권에 담은 작품집', 'Drawings and stories in one keepsake book', '絵と作品をまとめた一冊の作品集', '把画作和小故事收进一本作品集'],
    ['아이 그림으로 만든 3D 작품집 샘플', 'Sample 3D art book made from a child’s drawings', '子どもの絵で作った3D作品集のサンプル', '用孩子的画作制作的3D作品集样例'],
    ['Fiverr · 3D 플립북 (해외 주문)', 'Order on Fiverr · 3D flipbook', 'Fiverrで注文 · 3Dフリップブック', '在Fiverr下单 · 3D翻页书'],
    ['Fiverr · 아이 그림 3D 책 (해외 주문)', 'Order on Fiverr · Kids’ art 3D book', 'Fiverrで注文 · 子どもの絵の3Dブック', '在Fiverr下单 · 儿童画作3D书'],
    ['세로 · QR 메뉴판 · 새 샘플', 'Portrait · QR menu · New', '縦型 · QRメニュー · 新サンプル', '竖版 · 二维码菜单 · 新样例'],
    ['카페 · 예약·배달 버튼이 눌리는 메뉴북', 'Café · menu book with working booking and delivery buttons', 'カフェ · 予約・デリバリーボタンが押せるメニューブック', '咖啡馆 · 可点击预约、外卖按钮的菜单书'],
    ['넘겨 보기 →', 'Flip through →', 'めくってみる →', '翻阅 →'],
    ['가로', 'Landscape', '横型', '横版'],
    ['제안서', 'Proposal', '提案書', '提案书'],
    ['물류 자동화 업체 · 배치도·일정·투자 회수', 'Logistics automation firm · layout, schedule, payback', '物流自動化企業 · 配置図・日程・投資回収', '物流自动化企业 · 布局图·进度·投资回收'],
    ['회사소개서', 'Company profile', '会社案内', '公司介绍'],
    ['건축사무소 · 사진 중심 포트폴리오', 'Architecture studio · photo-led portfolio', '建築設計事務所 · 写真中心のポートフォリオ', '建筑事务所 · 以照片为主的作品集'],
    ['커피 브랜드 · 매출·손익·리스크', 'Coffee brand · revenue, P&amp;L, risks', 'コーヒーブランド · 売上・損益・リスク', '咖啡品牌 · 营收·损益·风险'],
    ['세로', 'Portrait', '縦型', '竖版'],
    ['보장분석 리포트', 'Coverage review report', '保障分析レポート', '保障分析报告'],
    ['재무설계사 · 세로 하드커버 책', 'Financial planner · portrait hardcover book', 'ファイナンシャルプランナー · 縦型ハードカバーの本', '理财规划师 · 竖版精装书'],
    ['내 자료로<br>무료 샘플 만들어 보기', 'Make a free sample<br>from your own file', '自分の資料で<br>無料サンプルを作る', '用自己的资料<br>免费生成样例'],
    ['PDF나 이미지를 올리면 바로 책처럼 넘겨볼 수 있습니다.', 'Upload a PDF or images and turn them like a book right away.', 'PDFや画像をアップロードすれば、すぐに本のようにめくれます。', '上传PDF或图片，马上就能像书一样翻阅。'],
    ['바로 체험하기 →', 'Try it now →', 'すぐに体験する →', '立即体验 →'],
    ['영문 샘플도 넘겨 보세요', 'English samples', '英語版サンプルもどうぞ', '也来看看英文样例'],
    ['제안서·회사소개서·사업 보고서·서비스 소개서를 영어로 만들었습니다. 버튼과 안내 문구까지 모두 영어입니다.', 'A proposal, company profile, business report and service brochure made in English, down to every button and label.', '提案書・会社案内・事業報告書・サービス紹介書を英語で作りました。ボタンや案内文まですべて英語です。', '提案书、公司介绍、业务报告、服务介绍均以英文制作，连按钮和提示文字也全部是英文。'],
    ['<b>EN</b>영문 샘플 전체 보기 →', '<b>EN</b>See all English samples →', '<b>EN</b>英語版サンプルをすべて見る →', '<b>EN</b>查看全部英文样例 →'],
    // 04 process
    ['<span class="pg">04</span>진행 방법', '<span class="pg">04</span>How it works', '<span class="pg">04</span>制作の流れ', '<span class="pg">04</span>制作流程'],
    ['파일만 보내 주세요', 'Just send the file', 'ファイルを送るだけ', '只需发送文件'],
    ['평일 기준으로 작업하며, 주말 작업은 어렵습니다.', 'We work on weekdays (Korea time); weekend work is not available.', '平日（韓国時間）に作業します。週末の作業はお受けしていません。', '按工作日（韩国时间）制作，周末无法安排。'],
    ['파일 보내기', 'Send your file', 'ファイルを送る', '发送文件'],
    ['완성된 PDF·PPT 또는 고해상도 이미지를 보내 주세요. 로고와 브랜드 색이 있다면 함께 알려 주세요.', 'Send a finished PDF, PPT or high-resolution images. If you have a logo and brand colors, include them too.', '完成したPDF・PPTまたは高解像度画像をお送りください。ロゴやブランドカラーがあれば一緒にお知らせください。', '请发送定稿的PDF、PPT或高清图片。如有标志和品牌色，也请一并告知。'],
    ['시안 확인', 'Review the draft', '試作の確認', '确认初稿'],
    ['제작한 시안을 확인해 주세요. 수정 요청은 한 번에 모아서 전달해 주시면 됩니다.', 'Check the draft we make. Please gather your change requests and send them together.', '制作した試作をご確認ください。修正のご依頼はまとめて一度にお送りください。', '请查看我们制作的初稿。修改意见请汇总后一次性发送。'],
    ['수정 후 전달', 'Revise and deliver', '修正して納品', '修改后交付'],
    ['패키지의 수정 횟수 안에서 반영한 뒤 웹 주소와 인쇄용 QR 코드로 최종본을 전달해 드립니다.', 'We apply revisions within your package’s limit, then deliver the final version as a web address and a print-ready QR code.', 'パッケージの修正回数の範囲で反映し、ウェブURLと印刷用QRコードで最終版をお渡しします。', '在套餐包含的修改次数内完成修改，最终以网址和可印刷二维码交付。'],
    ['주문 전 준비사항', 'Before you order', 'ご注文前の準備', '下单前请准备'],
    ['아래 자료를 미리 준비해 주시면 더 빨리 시작할 수 있습니다.', 'Having these ready lets us start sooner.', '以下の資料をご用意いただくと、より早く着手できます。', '提前准备以下资料，可以更快开工。'],
    ['제작할 메뉴판·카탈로그의 완성된 PDF, PPT 또는 고해상도 이미지 파일', 'The finished PDF, PPT or high-resolution images of your menu or catalog', '制作するメニュー・カタログの完成したPDF、PPTまたは高解像度画像ファイル', '需制作的菜单或产品目录的定稿PDF、PPT或高清图片文件'],
    ['매장·브랜드 로고 파일 (있는 경우)', 'Shop or brand logo file (if you have one)', '店舗・ブランドのロゴファイル（ある場合）', '门店或品牌标志文件（如有）'],
    ['<em>DELUXE·PREMIUM</em>연결할 외부 링크 주소 (네이버 플레이스, 인스타그램, 배달 앱 등)', '<em>DELUXE·PREMIUM</em>Links to connect (Naver Place, Instagram, delivery apps, etc.)', '<em>DELUXE·PREMIUM</em>つなげる外部リンクのURL（Naver Place、Instagram、デリバリーアプリなど）', '<em>DELUXE·PREMIUM</em>需要连接的外部链接（Naver Place、Instagram、外卖应用等）'],
    ['주요 사용 목적 (테이블 부착용, SNS 링크용, 제안서용 등)', 'Main use (table display, social media link, proposals, etc.)', '主な用途（テーブル掲示用、SNSリンク用、提案書用など）', '主要用途（桌面张贴、社交媒体链接、提案书等）'],
    // 05 FAQ
    ['<span class="pg">05</span>질문', '<span class="pg">05</span>FAQ', '<span class="pg">05</span>よくある質問', '<span class="pg">05</span>常见问题'],
    ['자주 묻는<br>질문', 'Frequently asked<br>questions', 'よくある<br>ご質問', '常见<br>问题'],
    ['정말 매달 내는 비용이 없나요?', 'Is there really no monthly fee?', '本当に毎月の費用はかかりませんか？', '真的没有月费吗？'],
    ['네. 구독형 메뉴판 서비스가 아니라 1회 제작 방식이라 월 이용료가 없습니다. PREMIUM은 웹 소스코드 전체와 무료 호스팅 배포 매뉴얼을 드려, 자사 서버나 도메인에 직접 올려 쓰실 수도 있습니다.',
     'Yes. It is a one-time build, not a subscription menu service, so there is no monthly fee. PREMIUM includes the full web source code and a free-hosting deployment manual, so you can host it on your own server or domain.',
     'はい。サブスク型のメニューサービスではなく一回制作のため、月額利用料はありません。PREMIUMではウェブのソースコード一式と無料ホスティングの公開マニュアルをお渡しするので、自社サーバーや独自ドメインで公開することもできます。',
     '是的。这不是订阅制菜单服务，而是一次性制作，所以没有月费。PREMIUM套餐还提供完整网页源代码和免费托管部署手册，您可以放到自己的服务器或域名上使用。'],
    ['손님이 앱을 설치해야 하나요?', 'Do guests need to install an app?', 'お客様はアプリをインストールする必要がありますか？', '顾客需要安装应用吗？'],
    ['아니요. 스마트폰 기본 카메라로 테이블 QR을 비추면 웹 브라우저에서 바로 열립니다.', 'No. They point their phone camera at the table QR and it opens straight in the web browser.', 'いいえ。スマホの標準カメラでテーブルのQRを読み取れば、ウェブブラウザですぐ開きます。', '不需要。用手机自带相机对准桌上的二维码，即可在浏览器中直接打开。'],
    ['어떤 파일을 보내야 하나요?', 'What files should I send?', 'どんなファイルを送ればいいですか？', '需要发送什么文件？'],
    ['완성된 PDF, PPT 또는 고해상도 이미지면 됩니다. 로고와 브랜드 대표 색이 있다면 함께 보내 주세요. DELUXE 이상은 연결할 네이버 플레이스·배달 앱·인스타그램 주소도 알려 주세요.',
     'A finished PDF, PPT or high-resolution images. Include your logo and main brand colors if you have them. For DELUXE and up, also send the Naver Place, delivery app or Instagram links to connect.',
     '完成したPDF、PPTまたは高解像度画像で大丈夫です。ロゴとブランドの代表色があれば一緒にお送りください。DELUXE以上は、つなげるNaver Place・デリバリーアプリ・InstagramのURLもお知らせください。',
     '定稿的PDF、PPT或高清图片即可。如有标志和品牌主色，请一并发送。DELUXE及以上套餐，还请提供需要连接的Naver Place、外卖应用、Instagram链接。'],
    ['수정은 몇 번까지 가능한가요?', 'How many revisions do I get?', '修正は何回までできますか？', '可以修改几次？'],
    ['수정 1회는 시안을 받으신 뒤 모아서 보내주신 요청 한 묶음입니다. 오탈자, 문구, 가격, 색상, 이미지 교체, 페이지 순서 변경은 패키지의 수정 횟수 안에서 반영합니다. 횟수를 넘으면 추가 수정으로, 페이지 추가나 전체 재디자인, 원본이 바뀌어 다시 만드는 경우는 추가 비용이 듭니다.',
     'One revision is one batch of requests you send after receiving the draft. Typos, wording, prices, colors, image swaps and page order changes are covered within your package’s revision count. Beyond that, extra revisions, added pages, a full redesign, or a rebuild because the original changed cost extra.',
     '修正1回は、試作をお受け取りの後にまとめてお送りいただく依頼ひとまとまりです。誤字・文言・価格・色・画像差し替え・ページ順の変更は、パッケージの修正回数の範囲で反映します。回数を超える追加修正、ページ追加や全面リデザイン、原本の変更による作り直しは追加費用がかかります。',
     '一次修改是指收到初稿后汇总发送的一批修改意见。错别字、文案、价格、颜色、图片替换、页面顺序调整，都在套餐的修改次数内完成。超出次数的追加修改、增加页面、整体重新设计、因原稿变更而重做，需另行收费。'],
    ['PDF를 그냥 이미지로 보여 주는 건가요?', 'Is it just the PDF shown as images?', 'PDFをそのまま画像で見せるだけですか？', '只是把PDF当图片展示吗？'],
    ['페이지를 움직이는 화면으로 다시 구성하고, 원문 보기에서 원본을 그대로 확인하실 수 있습니다.', 'No. Pages are rebuilt as moving screens, and “View original” still shows the original exactly as it was.', 'いいえ。ページを動く画面として作り直し、「原本を見る」で元の資料もそのまま確認できます。', '不是。页面会重新制作成动态画面，同时可在“查看原文”中看到原样文件。'],
    ['휴대폰에서도 열리나요?', 'Does it open on phones?', 'スマホでも開けますか？', '手机上也能打开吗？'],
    ['네, 웹 주소 하나로 PC와 휴대폰 모두에서 열립니다.', 'Yes, one web address opens on both PC and phone.', 'はい、ひとつのURLでPCでもスマホでも開けます。', '可以，一个网址在电脑和手机上都能打开。'],
    ['아이 그림책은 아이 사진·이름이 공개되나요?', 'Will my child’s photos or name be made public?', '子どもの写真や名前が公開されることはありますか？', '孩子的照片和名字会被公开吗？'],
    ['아니요. 아이 이름·사진·학교처럼 개인정보나 민감한 정보가 담긴 책은 비공개로 진행하고, 받으신 링크를 가진 분만 볼 수 있게 전달합니다. 저희 샘플이나 홍보에는 쓰지 않으며, 원하시면 작업이 끝난 뒤 보내 주신 원본 사진과 파일을 삭제해 드립니다. 홈페이지의 아이 그림책 샘플에 나오는 그림과 이름은 샘플용입니다.',
     'No. Books that contain personal or sensitive details, such as a child’s name, photos or school, are made privately and delivered so that only people with your link can see them. We never use them as samples or in promotion, and if you wish, we delete the original photos and files you sent once the work is done. The drawings and name in the kids’ art book sample on this site are for sample use only.',
     'いいえ。お子さまの名前・写真・学校など、個人情報や機微な情報が含まれる本は非公開で制作し、お渡しするリンクを知っている方だけが見られる形でお届けします。当方のサンプルや宣伝には使わず、ご希望があれば制作後にお送りいただいた元の写真やファイルを削除します。このサイトの子どもの作品集サンプルに出てくる絵と名前はサンプル用です。',
     '不会。含有孩子姓名、照片、学校等个人信息或敏感信息的书册，我们会以非公开方式制作，只有持有您链接的人才能查看。我们不会将其用作样例或宣传；如您需要，完成后会删除您发送的原始照片和文件。本网站儿童作品集样例中的画作和名字仅作样例使用。'],
    ['기밀 자료도 맡겨도 되나요?', 'Can I send confidential material?', '機密資料を預けても大丈夫ですか？', '机密资料也可以交给你们吗？'],
    ['보내 주신 자료는 제작 목적으로만 사용하며 외부에 공개하지 않습니다. 작업이 끝난 뒤 삭제를 원하시면 말씀해 주세요. 민감한 내용은 가려서 보내 주셔도 됩니다.', 'Your files are used only to make your book and are never shared. Tell us if you want them deleted after the work is done. You may also mask sensitive content before sending.', 'お送りいただいた資料は制作目的にのみ使い、外部に公開しません。作業後に削除をご希望の場合はお申し付けください。機密性の高い内容は伏せてお送りいただいても構いません。', '您发送的资料仅用于制作，不会对外公开。如希望在完成后删除，请告诉我们。敏感内容也可以遮盖后再发送。'],
    ['제작물의 권리는 어떻게 되나요?', 'Who owns the finished work?', '制作物の権利はどうなりますか？', '成品的权利归谁？'],
    ['최종 확정되어 전달된 제작물의 내용과 디자인은 의뢰인에게 귀속되며 상업적으로 이용하실 수 있습니다. 3D 책자를 보여 주는 뷰어 프로그램은 제작자 소유입니다. 작업물을 포트폴리오로 쓰는 것은 의뢰인이 동의한 경우에만 합니다.',
     'The content and design of the final delivered work belong to you, and you may use them commercially. The viewer program that displays the 3D book belongs to the maker. We only use your work in our portfolio with your consent.',
     '最終確定して納品した制作物の内容とデザインはご依頼主に帰属し、商用利用できます。3Dブックを表示するビューアープログラムは制作者の所有です。制作物をポートフォリオに使うのは、ご依頼主の同意がある場合に限ります。',
     '最终确认并交付的成品，其内容与设计归委托方所有，可用于商业用途。展示3D书册的阅读器程序归制作方所有。只有在委托方同意的情况下，我们才会将作品用于作品集。'],
    // 06 reviews
    ['후기', 'Reviews', 'レビュー', '评价'],
    ['<span class="pg">06</span>후기', '<span class="pg">06</span>Reviews', '<span class="pg">06</span>お客様の声', '<span class="pg">06</span>客户评价'],
    ['받아 보신 분들이<br>남긴 이야기', 'In our<br>clients’ words', 'ご利用いただいた<br>方々の声', '来自客户的<br>真实评价'],
    ['크몽·Fiverr·이메일과 이 홈페이지로 받은 실제 후기만 싣습니다. 남겨 주신 분이 공개에 동의하고, 저희가 확인한 후기만 올립니다.', 'Only real reviews we received on Kmong, Fiverr, by email or on this site appear here, and only after the writer agreed to share them and we checked them.', 'クモン・Fiverr・メール、そしてこのサイトでいただいた実際のレビューだけを掲載しています。公開に同意いただき、私たちが確認したものだけを載せます。', '这里只刊登我们在Kmong、Fiverr、邮件以及本网站收到的真实评价，且仅在作者同意公开并经我们确认后发布。'],
    ['첫 후기를 기다리고 있습니다', 'Waiting for our first review', '最初のレビューをお待ちしています', '期待您的第一条评价'],
    ['작업을 받아 보신 분의 후기가 이곳에 차례로 실립니다.', 'Reviews from clients will appear here as they come in.', 'ご利用いただいた方のレビューを、ここに順に掲載していきます。', '客户的评价将陆续展示在这里。'],
    ['작업을 받아 보셨나요?', 'Worked with us?', 'ご利用いただきましたか？', '用过我们的服务吗？'],
    ['짧은 한마디도 좋습니다. 남겨 주신 후기는 확인한 뒤 이 공간에 실어 드립니다.', 'Even a line helps. We’ll check your review and post it here.', 'ひとことでも大歓迎です。いただいたレビューは確認のうえ、ここに掲載します。', '一句话也可以。收到评价后，我们确认后会刊登在这里。'],
    ['<b>WRITE</b>후기 쓰기 →', '<b>WRITE</b>Write a review →', '<b>WRITE</b>レビューを書く →', '<b>WRITE</b>写评价 →'],
    ['<b>크몽</b>크몽 후기 보기 →', '<b>Kmong</b>See reviews on Kmong →', '<b>Kmong</b>クモンのレビューを見る →', '<b>Kmong</b>查看Kmong上的评价 →'],
    ['원문 보기', 'Original', '原文を見る', '查看原文'],
    ['별점', 'Rating', '評価', '评分'],
    ['크몽', 'Kmong', 'Kmong', 'Kmong'],
    ['이메일로 받은 후기', 'By email', 'メールでいただいたレビュー', '邮件评价'],
    // review form
    ['홈페이지', 'This site', 'このサイト', '本网站'],
    ['이름 (홈페이지에 그대로 보입니다)', 'Name (shown on this page as written)', 'お名前（このページにそのまま表示されます）', '姓名（将按原样显示在本页）'],
    ['예: 김○○ 사장님', 'e.g. Jamie K., café owner', '例：山田（カフェ店主）', '例：王先生（咖啡店店主）'],
    ['받으신 작업', 'What we made for you', 'ご依頼の内容', '您定制的内容'],
    ['선택해 주세요', 'Choose one', '選んでください', '请选择'],
    ['3D 책자 (제안서·소개서·보고서)', '3D booklet (proposal, profile, report)', '3Dブック（提案書・会社案内・報告書）', '3D手册（提案书·介绍·报告）'],
    ['기타', 'Other', 'その他', '其他'],
    ['받아 보신 책자가 어땠는지, 손님·거래처 반응은 어땠는지 편하게 적어 주세요.', 'How did the book turn out, and how did your customers or clients react? Write freely.', '仕上がったブックはいかがでしたか。お客様や取引先の反応も、気軽にお書きください。', '成品效果如何？顾客或合作方的反应怎样？请随意写下。'],
    ['적은 이름과 후기가 이 홈페이지에 공개되는 것에 동의합니다.', 'I agree that my name and review may be shown on this site.', '書いた名前とレビューがこのサイトに公開されることに同意します。', '我同意将我填写的姓名和评价公开在本网站。'],
    ['연락처나 아이 이름처럼 개인 정보는 적지 말아 주세요. 확인 후 승인된 후기만 공개됩니다.', 'Please leave out personal details such as phone numbers or children’s names. Reviews appear only after we approve them.', '連絡先やお子さまのお名前などの個人情報は書かないでください。確認・承認したレビューだけが公開されます。', '请勿填写联系方式、孩子姓名等个人信息。评价经我们确认批准后才会公开。'],
    ['후기 보내기', 'Send review', 'レビューを送る', '提交评价'],
    ['닫기', 'Close', '閉じる', '关闭'],
    ['이름을 적어 주세요.', 'Please enter your name.', 'お名前を入力してください。', '请填写姓名。'],
    ['받으신 작업을 골라 주세요.', 'Please choose what we made for you.', 'ご依頼の内容を選んでください。', '请选择您定制的内容。'],
    ['후기를 10자 이상 적어 주세요.', 'Please write at least 10 characters.', 'レビューは10文字以上でお願いします。', '评价请至少写10个字。'],
    ['공개 동의에 체크해 주세요.', 'Please tick the box to agree to publishing.', '公開への同意にチェックしてください。', '请勾选同意公开。'],
    ['잠시 후 다시 보내 주세요.', 'Please wait a moment before sending again.', '少し時間をおいてから送ってください。', '请稍后再提交。'],
    ['보내는 중입니다…', 'Sending…', '送信中です…', '正在提交…'],
    ['고맙습니다! 확인 후 이 공간에 실어 드리겠습니다.', 'Thank you! We’ll post it here once we’ve checked it.', 'ありがとうございます！確認のうえ、ここに掲載します。', '谢谢！确认后我们会将其刊登在这里。'],
    ['보내지 못했습니다. 잠시 후 다시 시도하시거나 thelcoworks@gmail.com 으로 보내 주세요.', 'It didn’t go through. Please try again shortly or email thelcoworks@gmail.com.', '送信できませんでした。少し後でもう一度お試しいただくか、thelcoworks@gmail.com へお送りください。', '提交失败。请稍后重试，或发送邮件至 thelcoworks@gmail.com。'],
    // 07 contact
    ['<span class="pg">07</span>제작 문의', '<span class="pg">07</span>Get a quote', '<span class="pg">07</span>制作のご相談', '<span class="pg">07</span>咨询制作'],
    ['파일만 보내 주시면<br>제작은 제가 맡습니다', 'Send the file,<br>I’ll handle the rest', 'ファイルを送っていただければ<br>制作はお任せください', '您只需发送文件<br>制作交给我'],
    ['메뉴판·카탈로그·제안서 등 자료 종류와 대략적인 장수, 사용 목적, 필요한 일정을 알려 주시면 가능한 범위와 일정을 안내해 드립니다.', 'Tell me the type of document (menu, catalog, proposal…), roughly how many pages, what it is for and when you need it, and I’ll reply with what’s possible and a timeline.', 'メニュー・カタログ・提案書など資料の種類、おおよそのページ数、用途、ご希望の日程をお知らせいただければ、対応範囲とスケジュールをご案内します。', '请告诉我资料类型（菜单、产品目录、提案书等）、大致页数、用途和所需时间，我会回复可制作的范围与时间安排。'],
    ['이메일', 'Email', 'メール', '邮箱'],
    ['주소 복사', 'Copy address', 'アドレスをコピー', '复制邮箱'],
    ['제작 문의를 남겨 주시면 자료 검토 후, 크몽 안전결제 링크와 예상 제작 일정을 안내해 드립니다.', 'After reviewing your request and files, I’ll send a secure payment link (via Kmong, a Korean freelance marketplace) and an estimated schedule. Overseas clients can order on Fiverr or simply email me.', 'ご相談をいただくと資料を確認のうえ、Kmong（韓国のフリーランスマーケット）の安全決済リンクと制作予定をご案内します。海外のお客様はFiverrまたはメールでどうぞ。', '收到咨询并查看资料后，我会发送Kmong（韩国自由职业平台）的安全支付链接和预计制作时间。海外客户可通过Fiverr下单或直接发邮件。'],
    ['1분 간편 제작 문의 (무료)', '1-minute inquiry form (free)', '1分でできる制作のご相談（無料）', '1分钟快速咨询（免费）'],
    ['크몽 안전결제 바로가기', 'Pay securely on Kmong', 'Kmongで安全に決済', '前往Kmong安全支付'],
    ['크몽 · 아이 그림 3D 책', 'Kids’ art 3D book on Kmong', 'Kmong · 子どもの絵の3Dブック', 'Kmong · 儿童画作3D书'],
    ['서비스 소개서 3D로 보기', 'View our brochure in 3D', 'サービス紹介を3Dで見る', '以3D形式查看服务介绍'],
    // footer
    ['상호', 'Business', '屋号', '商号'],
    ['대표', 'Owner', '代表', '负责人'],
    ['© LCO Pagecraft · 모든 샘플은 가상 자료입니다', '© LCO Pagecraft · All samples are fictional', '© LCO Pagecraft · サンプルはすべて架空の資料です', '© LCO Pagecraft · 所有样例均为虚构资料'],
    // attributes (alt / aria-label)
    ['조명 아래 놓인 3D 책 샘플. 아이 그림책, 사업 보고서, QR 메뉴판을 골라 볼 수 있고, 페이지가 차례로 넘어갑니다.', '3D book samples under a spotlight. Choose the kids’ art book, the business report or the QR menu, and watch the pages turn.', '照明の下に置かれた3Dブックのサンプル。子どもの絵本・事業報告書・QRメニューを選べて、ページが順にめくれます。', '灯光下的3D书册样例。可选择儿童画册、业务报告或二维码菜单，页面会依次翻动。'],
    ['쇼룸 조작', 'Showroom controls', 'ショールーム操作', '展厅控制'],
    ['이전 페이지', 'Previous page', '前のページ', '上一页'],
    ['다음 페이지', 'Next page', '次のページ', '下一页'],
    ['영상 보기와 원문 보기 버튼이 있는 제안서 샘플 화면', 'Proposal sample with Watch video and View original buttons', '「動画を見る」「原本を見る」ボタンのある提案書サンプル画面', '带有观看视频和查看原文按钮的提案书样例画面'],
    ['표와 그래프가 담긴 보고서 샘플 화면', 'Report sample with tables and charts', '表とグラフが入った報告書サンプル画面', '包含表格和图表的报告样例画面'],
    ['건축사무소 브랜드 색과 사진을 적용한 회사소개서 샘플 화면', 'Company profile sample using an architecture studio’s brand colors and photos', '建築設計事務所のブランドカラーと写真を使った会社案内サンプル画面', '采用建筑事务所品牌色和照片的公司介绍样例画面'],
    ['세로 하드커버 책으로 펼친 보장분석 리포트 샘플 화면', 'Coverage review report sample opened as a portrait hardcover book', '縦型ハードカバーの本として開いた保障分析レポートのサンプル画面', '以竖版精装书展开的保障分析报告样例画面'],
    ['모노그램 커피 QR 3D 메뉴판 샘플', 'Monogram Coffee QR 3D menu sample', 'モノグラム・コーヒーのQR 3Dメニューサンプル', 'Monogram Coffee二维码3D菜单样例'],
    ['물류센터 자동화 제안서 샘플', 'Warehouse automation proposal sample', '物流センター自動化の提案書サンプル', '物流中心自动化提案书样例'],
    ['건축사무소 회사소개서 샘플', 'Architecture studio company profile sample', '建築設計事務所の会社案内サンプル', '建筑事务所公司介绍样例'],
    ['커피 로스터리 분기 사업 보고서 샘플', 'Coffee roastery quarterly business report sample', 'コーヒー焙煎所の四半期事業報告書サンプル', '咖啡烘焙坊季度业务报告样例'],
    ['보장분석 리포트 샘플 요약 영상', 'Coverage review report sample summary video', '保障分析レポートサンプルの要約動画', '保障分析报告样例摘要视频'],
    // strings set by scripts (showroom bar, copy button, 3D wall text)
    ['아이 그림책', 'Kids’ art book', '子どもの絵本', '儿童画册'],
    ['아이 그림책 샘플', 'Kids’ art book sample', '子どもの絵本のサンプル', '儿童画册样例'],
    ['눌러서 책 넘겨 보기', 'Tap to turn the pages', 'タップしてページをめくる', '点击翻阅本书'],
    ['아이 그림책 열기', 'Open kids’ art book', '子どもの絵本を開く', '打开儿童画册'],
    ['<span>아이 그림책 열기</span> ↗', '<span>Open kids’ art book</span> ↗', '<span>子どもの絵本を開く</span> ↗', '<span>打开儿童画册</span> ↗'],
    ['솔이의 반짝반짝 작품집', 'Soli’s Sparkly Art Book', 'ソリのキラキラ作品集', 'Soli的闪亮作品集'],
    ['모노그램 커피 3분기 사업 보고서', 'Monogram Coffee Q3 business report', 'モノグラム・コーヒー 第3四半期 事業報告書', 'Monogram Coffee 第三季度业务报告'],
    ['모노그램 커피 QR 3D 메뉴판', 'Monogram Coffee QR 3D menu', 'モノグラム・コーヒー QR 3Dメニュー', 'Monogram Coffee 二维码3D菜单'],
    ['사업 보고서 열기', 'Open business report', '事業報告書を開く', '打开业务报告'],
    ['QR 메뉴판 열기', 'Open QR menu', 'QRメニューを開く', '打开二维码菜单'],
    ['조명: 낮', 'Light: day', '照明：昼', '灯光：日'],
    ['복사했어요', 'Copied', 'コピーしました', '已复制'],
    ['선택됨, 직접 복사해 주세요', 'Selected — please copy it', '選択しました。コピーしてください', '已选中，请手动复制'],
    ['PPT·PDF를 책처럼 넘겨보는 3D 웹 책자', 'PPT and PDF turned into 3D web books', 'PPT・PDFを本のようにめくる3Dウェブブック', '像书一样翻阅PPT·PDF的3D网页书册']
  ];

  var DICT = {};
  LANGS.forEach(function (l, i) { if (i) { DICT[l] = {}; ROWS.forEach(function (r) { DICT[l][r[0]] = r[i]; }); } });

  var KEY = 'lco-lang';
  function pick() {
    var q = (location.search.match(/[?&]lang=(ko|en|ja|zh)\b/) || [])[1];
    if (q) return q;
    try { var s = localStorage.getItem(KEY); if (LANGS.indexOf(s) >= 0) return s; } catch (e) {}
    var n = (navigator.language || 'ko').toLowerCase().slice(0, 2);
    return LANGS.indexOf(n) >= 0 ? n : (n === 'ko' ? 'ko' : 'en');
  }
  var lang = pick();
  window.LCO_LANG = lang;
  window.LCO_T = function (ko) { return lang === 'ko' ? ko : ((DICT[lang] || {})[ko] || ko); };

  var norm = function (s) { return s.replace(/\s+/g, ' ').trim(); };
  var SKIP = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, SVG: 1, CANVAS: 1, SELECT: 1 };
  var units = null, attrs = null, ko = null;

  function collect() {
    units = []; attrs = [];
    (function walk(el) {
      for (var i = 0; i < el.children.length; i++) {
        var c = el.children[i]; if (SKIP[c.tagName.toUpperCase()]) continue;
        var direct = false;
        for (var j = 0; j < c.childNodes.length; j++) { var n = c.childNodes[j]; if (n.nodeType === 3 && n.nodeValue.trim()) { direct = true; break; } }
        if (direct) { var h = norm(c.innerHTML); if (/[가-힣]/.test(h)) units.push([c, h]); } else walk(c);
      }
    })(document.body);
    [].forEach.call(document.querySelectorAll('[alt],[aria-label],[title]'), function (e) {
      ['alt', 'aria-label', 'title'].forEach(function (a) { var v = e.getAttribute(a); if (v && /[가-힣]/.test(v)) attrs.push([e, a, v]); });
    });
    var d = document.querySelector('meta[name="description"]');
    ko = { title: document.title, desc: d ? d.content : '' };
  }

  function apply(l) {
    lang = l; window.LCO_LANG = l;
    if (!units) collect();
    var D = DICT[l] || {};
    units.forEach(function (u) { var t = l === 'ko' ? u[1] : D[u[1]]; if (t != null) u[0].innerHTML = t; });
    attrs.forEach(function (a) { var t = l === 'ko' ? a[2] : D[a[2]]; if (t != null) a[0].setAttribute(a[1], t); });
    [].forEach.call(document.querySelectorAll('[data-intl-href]'), function (e) {
      if (!e.dataset.koHref) e.dataset.koHref = e.getAttribute('href');
      e.setAttribute('href', l === 'ko' ? e.dataset.koHref : e.dataset.intlHref);
    });
    [].forEach.call(document.querySelectorAll('[data-intl-src]'), function (e) {
      if (!e.dataset.koSrc) e.dataset.koSrc = e.getAttribute('src');
      e.setAttribute('src', l === 'ko' ? e.dataset.koSrc : e.dataset.intlSrc);
    });
    [].forEach.call(document.querySelectorAll('a[href^="demo/"]'), function (e) { e.setAttribute('href', 'demo/?lang=' + l); });
    [].forEach.call(document.querySelectorAll('iframe[data-live-ko]'), function (f) {
      var want = l === 'ko' ? f.getAttribute('data-live-ko') : f.getAttribute('data-live-intl');
      if (f.getAttribute('src') !== want) f.setAttribute('src', want);
    });
    document.documentElement.lang = HTML_LANG[l];
    var m = META[l], d = document.querySelector('meta[name="description"]');
    document.title = m ? m[0] : ko.title; if (d) d.content = m ? m[1] : ko.desc;
    var sel = document.getElementById('langSel'); if (sel) sel.value = l;
    try { window.dispatchEvent(new CustomEvent('lco-lang', { detail: l })); } catch (e) {}
  }

  window.LCO_setLang = function (l) {
    if (LANGS.indexOf(l) < 0) return;
    try { localStorage.setItem(KEY, l); } catch (e) {}
    apply(l);
  };

  function init() {
    var sel = document.getElementById('langSel');
    if (sel) sel.addEventListener('change', function () { window.LCO_setLang(sel.value); });
    apply(lang);
  }
  init(); // loaded at the end of <body>, so the page above is already parsed
})();
