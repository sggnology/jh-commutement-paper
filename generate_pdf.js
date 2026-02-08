const puppeteer = require('puppeteer');
const path = require('path');

(async () => {
  console.log('PDF 변환을 시작합니다...');
  const browser = await puppeteer.launch();
  const page = await browser.newPage();

  // HTML 파일 경로 (현재 디렉토리의 index.html)
  const filePath = path.join(__dirname, 'index.html');
  // file:// 프로토콜을 사용하여 파일 로드
  await page.goto(`file://${filePath}`, { waitUntil: 'networkidle0' });

  // Tailwind CSS 및 폰트 로딩을 확실히 하기 위해 약간 대기
  await new Promise(r => setTimeout(r, 1000));

  // 페이지 전체 높이 계산
  const { width, height } = await page.evaluate(() => {
    const body = document.body;
    return {
      width: body.scrollWidth,
      height: body.scrollHeight
    };
  });

  console.log(`페이지 크기 감지됨: ${width}x${height}`);

  // 날짜 생성 (yyyyMMdd)
  const date = new Date();
  const yyyy = date.getFullYear();
  const MM = String(date.getMonth() + 1).padStart(2, '0');
  const dd = String(date.getDate()).padStart(2, '0');
  const filename = `output_${yyyy}${MM}${dd}.pdf`;

  // PDF 생성
  await page.pdf({
    path: filename,
    width: width + 50 + 'px', // 여유분 추가
    height: height + 50 + 'px', // 여유분 추가
    printBackground: true, // 배경색/이미지 포함
    margin: { top: 0, right: 0, bottom: 0, left: 0 }
  });

  await browser.close();
  console.log(`성공! ${filename} 파일이 생성되었습니다.`);
})();
