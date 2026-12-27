const siteLocale = (() => {
  const dictionary = {
    '화면 언어': ['Site language', '表示言語'],
    '주 메뉴': ['Main navigation', 'メインメニュー'],
    '윤슬교육개발원 홈': ['Yunseul Education home', 'ユンスル教育開発院 ホーム'],
    '윤슬교육개발원 로고': ['Yunseul Education logo', 'ユンスル教育開発院のロゴ'],
    '대표 소개': ['About', '代表紹介'],
    '교육 프로그램': ['Programs', '教育プログラム'],
    '수업 문의': ['Contact', 'お問い合わせ'],
    '웹 프로젝트': ['Web projects', 'Webプロジェクト'],
    '다크 모드': ['Dark mode', 'ダークモード'],
    '메뉴': ['Menu', 'メニュー'],
    '대전 지역 기관 방문 시니어 교육': ['On-site programs for older adults in Daejeon', '大田地域の施設向け訪問型シニア教室'],
    '어르신이 웃고, 움직이고, 함께하는 수업': ['Learn, move, and laugh together', '笑って、体を動かして、一緒に楽しむ教室'],
    '주간보호센터와 요양원 등 기관을 방문합니다. 매주 새로운 교구로 몸을 움직이는 활동과 기억력·집중력을 자극하는 놀이를 함께 진행합니다.': ['We visit day care centers, nursing homes, and other facilities. Each week we bring different materials for movement games and activities that engage memory and concentration.', 'デイサービスや介護施設などを訪問します。毎週異なる教材を使い、体を動かす活動や記憶力・集中力を使う遊びを行います。'],
    '교육 프로그램 보기': ['Explore programs', 'プログラムを見る'],
    '기관 수업 문의': ['Inquire about a visit', '施設向け教室のお問い合わせ'],
    '윤슬교육개발원 김지은 대표 프로필': ['Portrait of Ji-eun Kim, director of Yunseul Education', 'ユンスル教育開発院のキム・ジウン代表'],
    '윤슬교육개발원 대표 김지은': ['Ji-eun Kim, Director of Yunseul Education', 'ユンスル教育開発院 代表 キム・ジウン'],
    '주간보호센터와 요양원에서 어르신을 만나며, 누구나 자신의 속도로 즐겁게 참여할 수 있는 수업을 만들어 왔습니다.': ['Working with older adults in day care centers and nursing homes, I have developed classes that everyone can enjoy at their own pace.', 'デイサービスや介護施設で高齢の方々と接しながら、一人ひとりが自分のペースで楽しめる教室をつくってきました。'],
    '매주 새로운 교구와 놀이를 준비하고, 어르신의 움직임과 반응을 살피며 활동의 난이도를 조절합니다.': ['I prepare different materials and games each week and adjust the difficulty based on how participants move and respond.', '毎週新しい教材や遊びを用意し、参加者の動きや反応を見ながら難易度を調整します。'],
    '기관 방문 수업 안내': ['How on-site classes work', '訪問型教室のご案内'],
    '참여자의 움직임과 기관 공간을 살펴 앉아서 할 수 있는 활동도 구성합니다. 희망 과목과 일정을 알려주시면 수업 시간과 구성, 교구 준비, 비용을 함께 상의합니다.': ['We adapt activities to participants’ mobility and the space available, including seated options. Tell us your preferred program and schedule so we can discuss class length, activities, materials, and fees.', '参加者の動きや施設の広さに合わせ、座ったまま楽しめる活動もご用意します。ご希望の内容と日程をお知らせいただければ、時間、進め方、教材、費用をご相談します。'],
    '기관 정보와 희망 수업을 남겨 주세요. 확인 후 수업 구성과 진행 방법을 안내드립니다.': ['Tell us about your facility and the program you are interested in. We’ll get back to you with class options and how the visit can be arranged.', '施設情報とご希望のプログラムをお知らせください。確認後、教室内容と実施方法をご案内します。'],
    '대표전화 010-2829-1912': ['Phone: 010-2829-1912', '代表電話 010-2829-1912'],
    '‘필수’ 항목을 입력해 주세요. 참여 어르신의 정보는 인원수만 적어 주세요.': ['Complete the required fields. For participants, enter only the number of people.', '必須項目をご入力ください。参加者については人数のみご記入ください。'],
    '기관명': ['Facility name', '施設名'],
    '담당자 이름': ['Contact name', 'ご担当者名'],
    '기관 또는 담당자 연락처': ['Facility or contact phone', '施設またはご担当者の電話番号'],
    '참여 어르신 인원': ['Number of participants', '参加人数'],
    '기관 소재 지역': ['Facility location', '施設所在地'],
    '희망 과목': ['Preferred program', 'ご希望のプログラム'],
    '희망 일정': ['Preferred schedule', 'ご希望の日程'],
    '회신 이메일': ['Reply email address', '返信先メールアドレス'],
    '문의 내용': ['Your message', 'お問い合わせ内容'],
    '(필수)': ['(required)', '（必須）'],
    '예: 042-000-0000': ['e.g. 042-000-0000', '例：042-000-0000'],
    '예: 대전 동구': ['e.g. Dong-gu, Daejeon', '例：大田市東区'],
    '예: 화요일 오후 2시': ['e.g. Tuesdays at 2 p.m.', '例：火曜日の午後2時'],
    '희망하는 수업 방식이나 궁금한 점을 적어 주세요.': ['Tell us how you’d like the class to run or ask a question.', 'ご希望の実施方法やご質問をご記入ください。'],
    '아직 정하지 않았어요': ['Undecided', '未定'],
    '메일이 열리면 내용을 확인하고 메일 앱에서 보내기를 눌러 주세요.': ['Review the message and send it from your email app.', 'メールアプリが開いたら内容を確認して送信してください。'],
    '문의 이메일 작성': ['Compose an email', 'メールを作成'],
    '문의 내용 복사': ['Copy inquiry', 'お問い合わせ内容をコピー'],
    '복사용 문의 내용': ['Inquiry text to copy', 'コピー用のお問い合わせ内容'],
    '웹 개발 프로젝트': ['Web development projects', 'Web開発プロジェクト'],
    '이 웹사이트는 올인원 1-1 웹 개발 미션에서 시작했습니다.': ['This website began as the All-in-One 1-1 web development assignment.', 'このウェブサイトは、オールインワン1-1のWeb開発課題として制作を始めました。'],
    '사용 기술': ['Technologies', '使用技術'],
    '프로젝트 검색': ['Search projects', 'プロジェクト検索'],
    '저장소 이름 또는 설명': ['Repository name or description', 'リポジトリ名または説明'],
    '프로그래밍 언어': ['Programming language', 'プログラミング言語'],
    '다시 시도': ['Try again', '再試行'],
    '윤슬교육개발원': ['Yunseul Education Development Institute', 'ユンスル教育開発院'],
    '대표 김지은': ['Director: Ji-eun Kim', '代表 キム・ジウン'],
    '사업자등록번호 369-91-02619': ['Business registration no. 369-91-02619', '事業者登録番号 369-91-02619'],
    '윤슬교육개발원 연락처': ['Yunseul Education contact information', 'ユンスル教育開発院の連絡先'],
    '대표전화': ['Phone', '電話'],
    '이메일': ['Email', 'メール'],
    '© 2026 윤슬교육개발원': ['© 2026 Yunseul Education Development Institute', '© 2026 ユンスル教育開発院'],
    '맨 위로 ↑': ['Back to top ↑', 'ページ上部へ ↑'],
    '윤슬교육개발원 | 기관 방문 시니어 교육': ['Yunseul Education | On-site Programs for Older Adults', 'ユンスル教育開発院｜施設向け訪問型シニア教室'],
    '교육 프로그램 | 윤슬교육개발원': ['Programs | Yunseul Education', '教育プログラム｜ユンスル教育開発院'],
    '윤슬교육개발원은 대전 지역 주간보호센터와 요양원 등 기관에서 참여자에게 맞춘 시니어 교육을 진행합니다.': ['Yunseul Education brings tailored programs for older adults to day care centers, nursing homes, and other facilities in Daejeon.', 'ユンスル教育開発院は、大田地域のデイサービスや介護施設などで、参加者に合わせた訪問型のシニア教室を行います。'],
    '← 교육 프로그램 전체 보기': ['← All programs', '← プログラム一覧へ'],
    '이런 활동을 합니다': ['What we do', '主な活動'],
    '수업 갤러리': ['Class gallery', '教室ギャラリー'],
    '이 과목 문의하기': ['Ask about this program', 'このプログラムについて問い合わせる'],
    '수업 소개와 사진 보기 →': ['Details and photos →', '内容と写真を見る →'],
    '{name} 상세 보기': ['View {name}', '{name}の詳細を見る'],
    '{name} 수업 소개와 사진 보기': ['See details and photos for {name}', '{name}の内容と写真を見る'],
    '{name} · 원본 사진 새 탭에서 보기': ['{name} · open full photo in a new tab', '{name}・元の写真を新しいタブで見る'],
    '프로그램을 찾을 수 없습니다. 교육 프로그램 전체 보기에서 과목을 선택해 주세요.': ['Program not found. Choose a program from the program list.', 'プログラムが見つかりません。プログラム一覧から選んでください。'],
    '문의 접수하기': ['Send inquiry', '問い合わせを送信'],
    '문의 접수하기를 누르면 작성한 내용이 윤슬교육개발원에 전달됩니다.': ['Select Send inquiry to send your message to Yunseul Education.', '「問い合わせを送信」を押すと、内容がユンスル教育開発院に送信されます。'],
    '1명 이상의 인원을 숫자로 입력해 주세요.': ['Enter a whole number of 1 or more.', '1以上の整数で人数をご入力ください。'],
    '항목을 선택해 주세요.': ['Select an option.', '項目を選択してください。'],
    '이 항목을 입력해 주세요.': ['Complete this field.', 'この項目をご入力ください。'],
    '연락처를 확인해 주세요. 예: 042-000-0000': ['Check the phone number, e.g. 042-000-0000.', '電話番号をご確認ください。例：042-000-0000'],
    '이메일 형식을 확인해 주세요. 예: test@example.com': ['Enter a valid email address, e.g. test@example.com.', 'メールアドレスの形式をご確認ください。例：test@example.com'],
    '입력칸 아래의 안내를 확인해 주세요.': ['Check the messages below the fields.', '入力欄の下に表示された案内をご確認ください。'],
    '문의 내용을 복사했습니다. 사용하시는 메일에서 붙여넣어 보내세요.': ['Inquiry copied. Paste it into your email app to send it.', '内容をコピーしました。メールアプリに貼り付けて送信してください。'],
    '아래에 선택된 내용을 복사해 사용하시는 메일에서 보내세요.': ['Copy the selected text below and send it from your email app.', '下で選択されている内容をコピーし、メールアプリから送信してください。'],
    '메일 작성 화면을 요청했습니다. 메일이 열리지 않으면 문의 내용 복사를 이용해 주세요.': ['Your email app should open. If it does not, use Copy inquiry.', 'メールアプリを開くようにしました。開かない場合は、お問い合わせ内容をコピーしてください。'],
    '문의 접수 중…': ['Sending…', '送信中…'],
    '문의를 보내는 중입니다…': ['Sending your inquiry…', 'お問い合わせを送信しています…'],
    '접수에 실패했습니다. 입력 내용을 복사해 이메일로 문의하실 수 있습니다.': ['Your inquiry could not be sent. You can copy it and send it by email.', '送信できませんでした。内容をコピーしてメールでお問い合わせいただけます。'],
    '문의가 접수되었습니다. 남겨주신 연락처를 확인하고 안내드리겠습니다.': ['Your inquiry was received. We’ll reply using the contact details you provided.', 'お問い合わせを受け付けました。ご入力いただいた連絡先にご案内します。'],
    '접수 여부를 확인할 수 없습니다. 다시 보내기 전에 이메일로 접수 여부를 확인해 주세요.': ['We could not confirm receipt. Please email us to check before sending again.', '受付状況を確認できませんでした。再送信の前にメールでお問い合わせください。'],
    '언어 미지정': ['No language specified', '言語未指定'],
    '전체 언어': ['All languages', 'すべての言語'],
    'GitHub 프로젝트를 불러오는 중입니다…': ['Loading GitHub projects…', 'GitHubプロジェクトを読み込み中…'],
    '표시할 프로젝트가 없습니다.': ['No projects to display.', '表示できるプロジェクトがありません。'],
    '프로젝트를 불러올 수 없습니다.': ['Could not load projects.', 'プロジェクトを読み込めませんでした。'],
    'GitHub에서 보기': ['View on GitHub', 'GitHubで見る'],
    '저장소 설명이 없습니다.': ['No repository description.', 'リポジトリの説明はありません。'],
    '{name} 저장소를 GitHub에서 보기': ['View the {name} repository on GitHub', 'GitHubで{name}リポジトリを見る'],
    '프로젝트 {count}개': ['Projects shown: {count}', '表示中のプロジェクト：{count}件'],
    '검색 조건에 맞는 프로젝트가 없습니다.': ['No projects match your filters.', '検索条件に一致するプロジェクトがありません。'],
    '신체레크레이션': ['Movement and recreation', '体操・レクリエーション'],
    '손유희와 리듬 체조로 몸을 풀고, 공이나 팝튜브를 활용해 함께 놀이합니다.': ['Warm up with hand games and rhythmic movement, then play together with balls or pop tubes.', '手遊びやリズム体操で体をほぐし、ボールやポップチューブを使って一緒に遊びます。'],
    '가벼운 손동작으로 시작해 팝튜브 연결, 공 전달, 협동 놀이로 이어갑니다. 참여자의 움직임과 기관 공간에 맞춰 앉은 자세로도 진행할 수 있습니다.': ['We start with gentle hand movements, then connect pop tubes, pass a ball, and play cooperative games. Activities can be done seated to suit participants and the room.', '軽い手の動きから始め、ポップチューブをつなぐ遊び、ボール渡し、協力ゲームへと進みます。参加者の動きや会場に合わせて、座ったままでも行えます。'],
    '손유희와 리듬 체조': ['Hand games and rhythmic movement', '手遊びとリズム体操'],
    '팝튜브를 연결하는 협동 놀이': ['Cooperative pop-tube game', 'ポップチューブをつなぐ協力ゲーム'],
    '공이나 스카프를 활용한 활동': ['Activities with balls or scarves', 'ボールやスカーフを使った活動'],
    '어르신들이 색색의 팝튜브를 연결해 함께 들어 올리는 모습': ['Participants lift a chain of colorful pop tubes together', '参加者が色とりどりのポップチューブをつなぎ、一緒に持ち上げる様子'],
    '팝튜브를 연결하는 단체 활동': ['Group activity with pop tubes', 'ポップチューブをつなぐグループ活動'],
    '실버음악': ['Music for older adults', 'シニア音楽'],
    '익숙한 노래를 함께 부르고 손뼉이나 소고로 박자를 맞춥니다.': ['Sing familiar songs and keep the beat by clapping or playing a small Korean drum.', 'なじみのある歌を歌い、手拍子や韓国の小太鼓ソゴで拍子を取ります。'],
    '친숙한 노래로 수업을 열고 손뼉과 소고로 박자를 맞춥니다. 가사를 함께 떠올리고 노래에 얽힌 추억을 나눕니다. 참여자의 반응에 맞춰 박자와 동작을 조절합니다.': ['We open with familiar songs and keep time with clapping and the sogo, a small Korean drum. We recall lyrics and share memories the songs bring back. We adapt the tempo and movements to the group.', 'なじみのある歌から始め、手拍子や小太鼓ソゴで拍子を取ります。歌詞を思い出しながら、歌にまつわる思い出を語り合います。参加者の反応に合わせてテンポや動きを調整します。'],
    '익숙한 노래 함께 부르기': ['Sing familiar songs together', 'なじみのある歌を一緒に歌う'],
    '손뼉과 소고로 박자 맞추기': ['Keep the beat with clapping and a sogo drum', '手拍子と小太鼓ソゴで拍子を取る'],
    '노래에 얽힌 추억 나누기': ['Share memories brought back by songs', '歌にまつわる思い出を語り合う'],
    '어르신들이 앉아서 소고와 채를 들고 함께 박자를 맞추는 모습': ['Seated participants keep the beat with small drums and beaters', '参加者が座ってソゴとばちを持ち、一緒に拍子を取る様子'],
    '소고로 박자를 맞추는 활동': ['Keeping time with sogo drums', '小太鼓ソゴで拍子を取る活動'],
    '시니어미술': ['Arts and crafts for older adults', 'シニア向けアート'],
    '계절과 일상을 주제로 색칠하고, 오리고, 붙여 작품을 만듭니다.': ['Create seasonal and everyday artworks by coloring, cutting, and pasting.', '季節や日常をテーマに、色を塗ったり、切ったり、貼ったりして作品を作ります。'],
    '익숙한 소재를 그림과 만들기로 표현합니다. 같은 작품을 만들더라도 손 사용과 작업 속도에 맞춰 재료를 고르고 활동 단계를 조절합니다.': ['We explore familiar subjects through drawing and crafts. Even when everyone makes the same piece, we adapt materials and steps to each person’s hand mobility and pace.', '身近な題材を絵や工作で表現します。同じ作品を作る場合でも、一人ひとりの手の動きや作業のペースに合わせて材料や手順を調整します。'],
    '계절 도안 색칠하기': ['Color seasonal designs', '季節の下絵に色を塗る'],
    '오리고 붙여 책자 만들기': ['Cut and paste to make a booklet', '切って貼り、小冊子を作る'],
    '완성한 작품 함께 보기': ['Look at the finished work together', '完成した作品をみんなで見る'],
    '참여자들이 도안에 색을 칠해 훈민정음 책자를 만드는 모습': ['Participants color templates to make a Hunminjeongeum booklet', '参加者が下絵に色を塗り、訓民正音の小冊子を作る様子'],
    '훈민정음 책자 만들기': ['Making a Hunminjeongeum booklet', '訓民正音の小冊子作り'],
    '인지교구': ['Cognitive games with learning tools', '認知活動・教材遊び'],
    '교구를 직접 보고 만지며 색과 모양을 구분하고, 짝을 찾거나 순서를 맞춥니다.': ['Explore hands-on materials to identify colors and shapes, match pairs, and arrange items in order.', '教材を見て手で触りながら、色や形を見分け、同じものを探したり順番をそろえたりします。'],
    '색과 모양이 다른 교구를 손으로 조작하며 관찰하고 비교합니다. 칠교처럼 여러 방법으로 시도할 수 있는 활동을 활용하고, 참여자의 반응에 따라 규칙과 난이도를 바꿉니다.': ['Participants handle, observe, and compare pieces of different colors and shapes. We use open-ended activities such as tangrams and adapt rules and difficulty based on how participants respond.', '色や形の異なる教材を手で動かし、観察して比べます。タングラムのようにさまざまな方法を試せる活動を取り入れ、参加者の反応に応じてルールや難易度を変えます。'],
    '색과 모양별로 분류하기': ['Sort by color and shape', '色や形ごとに分ける'],
    '칠교 조각으로 모양 맞추기': ['Make shapes with tangram pieces', 'タングラムのピースで形を作る'],
    '짝을 찾고 순서 정하기': ['Match pairs and put items in order', 'ペアを探して順番を決める'],
    '참여자가 여러 색의 칠교 조각을 나무 틀에 맞추는 모습': ['A participant fits colorful tangram pieces into a wooden frame', '参加者が色とりどりのタングラムのピースを木枠にはめる様子']
  };

  const languageColumns = { en: 0, ja: 1 };
  const supported = (value) => value === 'ko' || Object.hasOwn(languageColumns, value);
  const preferenceKey = 'yunseul-language';
  const readPreference = () => {
    try { return localStorage.getItem(preferenceKey); }
    catch { return null; }
  };
  const url = new URL(window.location.href);
  const requested = url.searchParams.get('lang');
  const saved = readPreference();
  let selected = supported(requested) ? requested : supported(saved) ? saved : 'ko';

  const translate = (text, fields = {}) => {
    const translated = dictionary[text]?.[languageColumns[selected]] ?? text;
    return translated.replace(/\{(\w+)\}/g, (token, name) => fields[name] ?? token);
  };

  const pagePath = (path) => {
    const target = new URL(path, window.location.href);
    if (selected === 'ko') target.searchParams.delete('lang');
    else target.searchParams.set('lang', selected);
    return target.pathname + target.search + target.hash;
  };

  const textBindings = Array.from(document.querySelectorAll('[data-i18n]'))
    .flatMap((element) => Array.from(element.childNodes)
      .filter((node) => node.nodeType === Node.TEXT_NODE && node.textContent.trim())
      .map((node) => ({ node, original: node.textContent })));
  const attributeBindings = Array.from(document.querySelectorAll('[data-i18n-attrs]'))
    .flatMap((element) => element.dataset.i18nAttrs.split(/\s+/)
      .map((name) => ({ element, name, original: element.getAttribute(name) })));
  const crossPageLinks = Array.from(document.querySelectorAll('a[href^="./index.html"]'))
    .map((element) => ({ element, original: element.getAttribute('href') }));
  const chooser = document.querySelector('#site-language');
  const originalTitle = document.title;

  const render = () => {
    document.documentElement.lang = selected;
    document.title = translate(originalTitle);
    textBindings.forEach(({ node, original }) => {
      const content = original.trim();
      node.textContent = original.replace(content, () => translate(content));
    });
    attributeBindings.forEach(({ element, name, original }) => {
      element.setAttribute(name, translate(original));
    });
    crossPageLinks.forEach(({ element, original }) => { element.href = pagePath(original); });
  };

  render();
  if (chooser) {
    chooser.value = selected;
    chooser.hidden = false;
    chooser.addEventListener('change', () => {
      if (!supported(chooser.value)) return;
      selected = chooser.value;
      try { localStorage.setItem(preferenceKey, selected); }
      catch { /* The selected language still applies to links on this page. */ }
      try { history.replaceState(history.state, '', pagePath(window.location.href)); }
      catch { /* Local file previews may restrict address changes. */ }
      render();
      document.dispatchEvent(new Event('yunseul-language-change'));
    });
  }

  return { translate, pagePath };
})();
