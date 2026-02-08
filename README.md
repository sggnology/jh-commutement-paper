# 현장 노무 일일 보고서 (Daily Labor Report)

건설 현장 노무 관리 및 출역 기록을 위한 일일 보고서 생성 도구입니다. HTML 템플릿을 수정하고 Puppeteer를 사용하여 PDF 파일로 자동 변환할 수 있습니다.

## 기능

-   **HTML 템플릿**: `index.html` 파일을 통해 보고서 양식을 수정할 수 있습니다.
-   **PDF 자동 생성**: Node.js 스크립트를 통해 현재 날짜(`yyyyMMdd`)가 포함된 PDF 파일을 생성합니다.
-   **커스터마이징**: Tailwind CSS 기반으로 디자인되어 있어 스타일 수정이 용이합니다.

## 사전 요구 사항

-   [Node.js](https://nodejs.org/) (v14 이상 권장)
-   npm (Node.js 설치 시 포함됨)

## 설치 방법

1.  프로젝트 의존성 설치:

    ```bash
    npm install
    ```

## 사용 방법

1.  **보고서 내용 작성**:
    `index.html` 파일을 열어 필요한 내용을 수정하거나 브라우저에서 열어 확인할 수 있습니다. (PDF 생성 시에는 HTML 파일의 기본 상태가 렌더링됩니다. 동적으로 입력한 값은 스크립트 실행 시 포함되지 않으니, 고정된 텍스트는 HTML 코드 내 `value` 속성으로 넣거나 HTML 태그 자체를 수정하세요.)

2.  **PDF 생성**:
    아래 명령어를 터미널에서 실행하여 PDF를 생성합니다.

    ```bash
    node generate_pdf.js
    ```

3.  **결과 확인**:
    프로젝트 폴더 내에 `output_yyyyMMdd.pdf` (예: `output_20260208.pdf`) 파일이 생성됩니다.

## 파일 구조

-   `index.html`: 보고서 레이아웃 및 스타일이 정의된 메인 템플릿 파일
-   `generate_pdf.js`: HTML을 PDF로 변환하는 Puppeteer 스크립트
-   `output_*.pdf`: 생성된 보고서 PDF 파일

## 라이선스

이 프로젝트는 개인 사용을 목적으로 만들어졌습니다.
