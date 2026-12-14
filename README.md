# 한글 CSV · Hangul CSV

엑셀에서 한글이 깨져 보이는 CSV를 UTF-8 BOM으로 저장하는 작은 브라우저 도구입니다.
파일을 외부로 전송하지 않으며 별도 설치나 인터넷 연결 없이 사용할 수 있습니다.

A standalone, offline CSV encoding converter for Korean spreadsheets. Open index.html locally in a modern browser. No upload, tracking or dependencies.

[웹에서 바로 실행](https://plllar.github.io/hangul-csv/) · [표를 마크다운으로](https://plllar.github.io/table-to-md-ko/) · [한글 파일명 검사](https://plllar.github.io/hangul-name-check/)

![CSV checks](https://github.com/plllar/hangul-csv/actions/workflows/checks.yml/badge.svg)

## 개발자용 변환 모듈 · JavaScript API

Copy **codec.mjs** into a browser or Node.js 20+ project. No dependencies. Keep the MIT license with redistributed copies. The standalone HTML embeds the same function so it can be opened offline.

~~~js
import { convert } from './codec.mjs'
const bytes = Uint8Array.of(0xc7, 0xd1, 0xb1, 0xdb)
const { value, label, ambiguous, output } = convert(bytes)
console.log(value, label) // 한글 CP949 / EUC-KR
~~~

입력은 Uint8Array이며 두 번째 인수는 auto, utf-8, euc-kr 중 하나입니다. output은 BOM이 붙은 UTF-8 바이트입니다. ambiguous가 true이면 두 방식으로 읽은 결과가 다릅니다. 미리보기를 확인한 뒤 인코딩을 직접 지정하세요. 자동 모드에서 UTF-8 BOM은 우선합니다. 모듈을 직접 쓸 때는 호출자가 파일 크기를 제한하세요.

## 피드백과 기여

[이슈 열기](https://github.com/plllar/hangul-csv/issues/new) · 사용한 운영체제와 브라우저, 원본 인코딩, 예상한 글자, 실제 미리보기 결과를 적어 주세요. 개인정보와 실제 업무 파일은 보내지 마세요. 수정 시 index.html과 codec.mjs의 convert 함수를 함께 변경하고 node test.mjs를 실행하세요. GitHub Actions가 push와 PR마다 다시 확인합니다.

## 처음 실행하기

1. GitHub의 **Code → Download ZIP**을 누른 뒤 압축을 풉니다.
2. **index.html**을 Chrome 또는 Edge로 엽니다.
3. **예제로 체험**을 누르면 이름과 점수가 있는 표의 원문이 보입니다.
4. **파일 선택**으로 원본 CSV를 엽니다. 한글이 제대로 보이는지 확인합니다.
5. **변환본 저장**을 누르고 다운로드 폴더에서 이름 끝이 -utf8.csv인 파일을 엽니다.

## 지원 범위

- 파일 한 개당 최대 10 MiB. 첫 2,000자까지 미리 보여주며 전체 파일을 변환합니다.
- UTF-8을 먼저 검사하고 실패하면 브라우저의 EUC-KR 디코더로 CP949를 읽습니다. 두 방식 모두 유효한 바이트라면 자동 감지가 틀릴 수 있어 수동 선택도 지원합니다.
- 구분자, 따옴표, 줄바꿈, 수식을 수정하지 않습니다. 출처를 신뢰하는 파일만 스프레드시트에서 여세요.
- XLSX, UTF-16, 이미 문자가 손실된 파일은 지원하지 않습니다. 엑셀의 날짜 자동 변환이나 앞자리 0 삭제는 해결하지 않습니다.

## 테스트와 기여

Node.js 20 이상(전체 ICU 포함)에서 프로젝트 폴더를 열고 아래 명령을 실행하세요. 일반 사용에는 Node.js가 필요 없습니다.

    node test.mjs

브라우저에서는 예제 저장 후 변환본을 다시 열어 UTF-8로 인식되고 가나와 다라가 보이는지 확인합니다.
버그는 Issues에 브라우저 버전, 선택한 인코딩, 예상 결과와 실제 결과를 적어 주세요.
개인정보나 업무용 파일 대신 가짜 데이터로 만든 짧은 재현 예제를 사용해 주세요.
코드 변경은 관련 테스트와 함께 Pull Request로 보내 주세요.

## License

MIT. See LICENSE.
