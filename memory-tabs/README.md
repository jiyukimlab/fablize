# 📚 Memory Tabs — 도트 감성 작은 도서관

오늘 마음에 남은 문장을 **책갈피처럼 책장에 꽂아 두는** 작은 픽셀 도서관입니다.
문장을 모으는 앱이 아니라, *내가 어떤 문장에 반응하는 사람인지* 아카이브하는 서비스예요.

매일 한 장씩 꽂을수록 책장이 채워지고, 시간이 지나면 **"내 취향이 꽂힌 도서관"** 이 완성됩니다.

## 핵심 인터랙션

- **책장(Bookshelf)** — 감정(위로·설렘·집중·동기·회상·기록)이 곧 하나의 나무 선반. 저장한 문장은 감정 색깔의 책등(spine)이 되어 선반에 꽂힙니다.
- **저장** — `＋ 오늘의 문장 저장` → 문장·출처·감정 입력 → `BOOKMARK SAVED · 찰칵` 연출과 함께 새 책갈피가 책장 위에서 스르륵 꽂힙니다.
- **툴팁** — 책등에 마우스를 올리면 감정·날짜·문장 미리보기가 뜹니다.
- **펼쳐보기** — 책등을 클릭하면 종이가 펼쳐지듯(paper-unfold) 문장 카드가 열립니다.
- **검색** — 문장·출처·감정으로 필터링. 해당 감정 선반만 남습니다.

## 디자인

90년대 도서관 대출카드 · GameBoy Color · Animal Crossing 도서관 감성.
kraft paper 텍스처, olive/brown/cream 팔레트, 픽셀 폰트, 아주 약한 CRT scanline.

## 기술 스택

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS** (레이아웃) + 손으로 짠 픽셀 테마 CSS
- **Framer Motion** (책갈피 꽂힘 / 종이 펼침 애니메이션)
- **localStorage** (DB 없이 브라우저에 저장)
- 픽셀 폰트: **Galmuri**(한글/영문) + **Press Start 2P**(영문 타이틀)

> shadcn/ui는 기본 룩이 픽셀 감성과 충돌해, 입력 컴포넌트를 직접 스타일링했습니다.

## 실행

```bash
cd memory-tabs
npm install
npm run dev      # http://localhost:3000
# 또는
npm run build && npm run start
```

첫 방문 시 샘플 책갈피 몇 장이 미리 꽂혀 있습니다. 모든 데이터는 브라우저 localStorage에만 저장돼요.
