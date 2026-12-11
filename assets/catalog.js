/* 皮皮學習樂園：課程目錄（全站共用）。
   每一科 → 單元 → 課。各科的單元、課的名稱寫法可以不一樣，照課本寫就好。
   新增一課時，在這裡加一行；「回報問題」的選單會自動更新。
   dir／file 是網頁放的資料夾和檔名：在某一課（或某一單元）按「回報問題」時，靠它自動帶入目前的科目、單元、課。
   課程若在不同資料夾，可用該課的 dir 指定位置。
   open:false 的科目代表還沒開放，不會出現在「回報問題」的選項裡；開放後改成 open:true。 */
window.CATALOG = [
  {
    id: 'chinese', name: '國語', open: true, dir: 'chinese',
    units: [
      { name: '期中考（第 1～6 課）', dir: 'midterm', lessons: [
        { name: '第一課 水陸小高手', dir: 'unit-1', file: 'lesson-1.html' },
        { name: '第二課 放學後', dir: 'unit-1', file: 'lesson-2.html' },
        { name: '第二課補充 成語挑戰', dir: 'unit-1', file: 'idioms-2.html' },
        { name: '第三課 我的籃球夢', dir: 'unit-1', file: 'lesson-3.html' },
        { name: '第三課補充 成語挑戰', dir: 'unit-1', file: 'idioms-3.html' },
        { name: '第四課 永遠的馬偕', dir: 'unit-2', file: 'lesson-4.html' },
        { name: '第四課補充 成語挑戰', dir: 'unit-2', file: 'idioms-4.html' },
        { name: '第五課 假如給我三天光明', dir: 'unit-2', file: 'lesson-5.html' },
        { name: '第五課補充 成語挑戰', dir: 'unit-2', file: 'idioms-5.html' },
        { name: '第六課 攀登生命的高峰', dir: 'unit-2', file: 'lesson-6.html' },
        { name: '第六課補充 成語挑戰', dir: 'unit-2', file: 'idioms-6.html' }
      ] },
      { name: '期末考（第 7～12 課）', dir: 'final', lessons: [
        { name: '第七課 生字卡', dir: 'unit-3', file: 'hanzi-7.html' },
        { name: '第七課 習作練習', dir: 'unit-3', file: 'practice-7.html' },
        { name: '第七課補充 成語挑戰', dir: 'unit-3', file: 'idioms-7.html' },
        { name: '第八課 生字卡', dir: 'unit-3', file: 'hanzi-8.html' },
        { name: '第八課 習作練習', dir: 'unit-3', file: 'practice-8.html' },
        { name: '第八課補充 成語挑戰', dir: 'unit-3', file: 'idioms-8.html' },
        { name: '第九課 生字卡', dir: 'unit-3', file: 'hanzi-9.html' },
        { name: '第九課 練習', dir: 'unit-3', file: 'practice-9.html' },
        { name: '第九課補充 成語挑戰', dir: 'unit-3', file: 'idioms-9.html' },
        { name: '第十課 生字卡', dir: 'unit-4', file: 'hanzi-10.html' },
        { name: '第十課 練習', dir: 'unit-4', file: 'practice-10.html' },
        { name: '第十課補充 成語挑戰', dir: 'unit-4', file: 'idioms-10.html' },
        { name: '第十一課 生字卡', dir: 'unit-4', file: 'hanzi-11.html' },
        { name: '第十一課 練習', dir: 'unit-4', file: 'practice-11.html' },
        { name: '第十二課 生字卡', dir: 'unit-4', file: 'hanzi-12.html' },
        { name: '第十二課 練習', dir: 'unit-4', file: 'practice-12.html' }
      ] },
      { name: '字音字形測驗', dir: 'zyzx', lessons: [
        { name: '第 1 頁 字音（一） 1～50', file: 'test-1.html' },
        { name: '第 2 頁 字音（一） 51～100', file: 'test-2.html' },
        { name: '第 3 頁 字形（一） 1～50', file: 'test-3.html' },
        { name: '第 4 頁 字形（一） 51～100', file: 'test-4.html' },
        { name: '第 5 頁 字音（二） 1～50', file: 'test-5.html' },
        { name: '第 6 頁 字音（二） 51～100', file: 'test-6.html' },
        { name: '第 7 頁 字形（二） 1～50', file: 'test-7.html' },
        { name: '第 8 頁 字形（二） 51～100', file: 'test-8.html' }
      ] }
    ]
  },
  {
    id: 'english', name: '英文', open: true, dir: 'english',
    units: [
      { name: 'Wonder World 3（四上）', dir: 'ww3', lessons: [
        { name: 'Unit 1 The Big Wind', file: 'unit-1.html' }
      ] }
    ]
  },
  {
    id: 'science', name: '自然', open: true, dir: 'science',
    units: [
      { name: '期中考（第 1、2 單元）', dir: 'midterm', lessons: [
        { name: '1-1 一天的天空', dir: 'unit-1', file: 'lesson-1-1.html' },
        { name: '1-2 月亮的位置', dir: 'unit-1', file: 'lesson-1-2.html' },
        { name: '1-3 月相的變化', dir: 'unit-1', file: 'lesson-1-3.html' },
        { name: '2-1 認識水域環境', dir: 'unit-2', file: 'lesson-2-1.html' },
        { name: '2-2 水生植物', dir: 'unit-2', file: 'lesson-2-2.html' },
        { name: '2-3 水生動物', dir: 'unit-2', file: 'lesson-2-3.html' },
        { name: '2-4 珍惜水域環境', dir: 'unit-2', file: 'lesson-2-4.html' },
        { name: '第 2 單元 練習場', dir: 'unit-2', file: 'practice.html' }
      ] },
      { name: '期末考（第 3、4 單元）', dir: 'final', lessons: [
        { name: '3-1 影響物質變化的因素', dir: 'unit-3', file: 'lesson-3-1.html' },
        { name: '3-2 溫度對物質的影響', dir: 'unit-3', file: 'lesson-3-2.html' },
        { name: '3-3 酸與鹼對物質的影響', dir: 'unit-3', file: 'lesson-3-3.html' },
        { name: '第 3 單元 練習場', dir: 'unit-3', file: 'practice.html' },
        { name: '4-1 聲音的產生與傳播', dir: 'unit-4', file: 'lesson-4-1.html' },
        { name: '4-2 光的直進與反射', dir: 'unit-4', file: 'lesson-4-2.html' },
        { name: '4-3 聲音和光的應用', dir: 'unit-4', file: 'lesson-4-3.html' },
        { name: '第 4 單元 練習場', dir: 'unit-4', file: 'practice.html' }
      ] }
    ]
  },
  {
    id: 'math', name: '數學', open: true, dir: 'math',
    units: [
      { name: '期中考（第 1～5 單元）', dir: 'midterm', lessons: [
        { name: '1-1 認識大數', dir: 'unit-1', file: 'lesson-1-1.html' },
        { name: '1-2 比大小與大數加減', dir: 'unit-1', file: 'lesson-1-2.html' },
        { name: '第 2、4 單元共用練習｜乘除應用題：讀懂題目', dir: 'unit-2-4', file: 'lesson-1.html' },
        { name: '3-1 量角器', dir: 'unit-3', file: 'lesson-3-1.html' },
        { name: '3-2 旋轉角與角的合成分解', dir: 'unit-3', file: 'lesson-3-2.html' },
        { name: '5-1 公里', dir: 'unit-5', file: 'lesson-5-1.html' }
      ] },
      { name: '期末考（第 6～10 單元）', dir: 'final', lessons: [
        { name: '6-1 認識與分類三角形', dir: 'unit-6', file: 'lesson-6-1.html' },
        { name: '6-2 畫三角形與全等三角形', dir: 'unit-6', file: 'lesson-6-2.html' },
        { name: '第六單元 練習場', dir: 'unit-6', file: 'practice.html' },
        { name: '7-1 認識二位小數', dir: 'unit-7', file: 'lesson-7-1.html' },
        { name: '7-2 長度、比大小與小數加減', dir: 'unit-7', file: 'lesson-7-2.html' },
        { name: '第七單元 練習場', dir: 'unit-7', file: 'practice.html' },
        { name: '8-1 兩步驟的併式', dir: 'unit-8', file: 'lesson-8-1.html' },
        { name: '8-2 併式與四則混合', dir: 'unit-8', file: 'lesson-8-2.html' },
        { name: '第八單元 練習場', dir: 'unit-8', file: 'practice.html' },
        { name: '9-1 認識與互換分數', dir: 'unit-9', file: 'lesson-9-1.html' },
        { name: '9-2 分數的加減與整數倍', dir: 'unit-9', file: 'lesson-9-2.html' },
        { name: '第九單元 練習場', dir: 'unit-9', file: 'practice.html' },
        { name: '10-1 圖像統計圖與長條圖', dir: 'unit-10', file: 'lesson-10-1.html' },
        { name: '10-2 折線圖與複雜的統計圖', dir: 'unit-10', file: 'lesson-10-2.html' },
        { name: '第十單元 練習場', dir: 'unit-10', file: 'practice.html' }
      ] }
    ]
  },
  {
    id: 'social', name: '社會', open: true, dir: 'social',
    units: [
      { name: '期中考（第 1、2 單元）', dir: 'midterm', lessons: [
        { name: '1-1 家鄉在哪裡', dir: 'unit-1', file: 'lesson-1-1.html' },
        { name: '1-2 家鄉的地形', dir: 'unit-1', file: 'lesson-1-2.html' },
        { name: '1-3 氣候、水資源與生活', dir: 'unit-1', file: 'lesson-1-3.html' },
        { name: '2-1 傳統住屋與生活', dir: 'unit-2', file: 'lesson-2-1.html' },
        { name: '2-2 器物與生活', dir: 'unit-2', file: 'lesson-2-2.html' }
      ] },
      { name: '期末考（第 3、4 單元）', dir: 'final', lessons: [
        { name: '3-1 信仰與生活', dir: 'unit-3', file: 'lesson-3-1.html' },
        { name: '3-2 老街與生活', dir: 'unit-3', file: 'lesson-3-2.html' },
        { name: '4-1 生活的作息', dir: 'unit-4', file: 'lesson-4-1.html' },
        { name: '4-2 傳統的節慶', dir: 'unit-4', file: 'lesson-4-2.html' },
        { name: '4-3 現代的節日', dir: 'unit-4', file: 'lesson-4-3.html' }
      ] }
    ]
  }
];
