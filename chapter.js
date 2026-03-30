const chapterDataBasePath = 'data/units';

function getOfflineUnitData(unit) {
    const unitMap = window.UNIT_DATA_MAP || {};
    const key = `unit${String(unit).padStart(2, '0')}`;
    return unitMap[key] || null;
}

function escapeHtml(text) {
    return text
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;')
        .replaceAll("'", '&#39;');
}

function buildPrompt(problemText) {
    return `이 해석학 문제를 단계별로 풀이해줘: ${problemText}`;
}

async function solveWithGemini(problemText) {
    const prompt = buildPrompt(problemText);
    try {
        await navigator.clipboard.writeText(prompt);
        window.open('https://gemini.google.com/app', '_blank', 'noopener,noreferrer');
        alert('문제 프롬프트를 클립보드에 복사했습니다. 새 탭에서 Gemini를 열었습니다.');
    } catch (error) {
        console.error(error);
        alert('클립보드 복사에 실패했습니다. 브라우저 권한을 확인해 주세요.');
    }
}

function createProblemCard(problem, typeLabel) {
    const article = document.createElement('article');
    article.className = 'rounded-xl border border-sand bg-white/90 p-5 shadow-paper';

    const safeTitle = escapeHtml(problem.title || '문제');
    const safeBody = escapeHtml(problem.text || '');

    article.innerHTML = `
        <div class="mb-3 flex items-start justify-between gap-3">
            <h4 class="title-font text-2xl font-semibold text-ink">${safeTitle}</h4>
            <span class="rounded-full bg-sand/60 px-3 py-1 text-xs text-forest">${typeLabel}</span>
        </div>
        <p class="whitespace-pre-line text-sm leading-7 text-ink/85">${safeBody}</p>
        <div class="mt-4">
            <button type="button" class="inline-flex items-center gap-2 rounded-lg border border-clay px-3 py-2 text-sm font-medium text-forest hover:bg-sand/40" data-problem="${safeBody}">
                <i class="fa-solid fa-wand-magic-sparkles"></i>
                풀기
            </button>
        </div>
    `;

    const button = article.querySelector('button[data-problem]');
    button.addEventListener('click', () => solveWithGemini(problem.text));

    return article;
}

function createSection(section, index) {
    const sectionId = `section-${index + 1}`;
    const block = document.createElement('section');
    block.id = sectionId;
    block.className = 'rounded-2xl border border-sand bg-white/70 p-6';

    const safeSectionTitle = escapeHtml(section.title || '섹션');
    const safeExplanation = escapeHtml(section.explanation || '');

    block.innerHTML = `
        <h3 class="title-font mb-3 text-3xl font-semibold text-ink">${safeSectionTitle}</h3>
        <p class="mb-5 whitespace-pre-line text-sm leading-7 text-ink/85">${safeExplanation}</p>
        <div class="mb-5 space-y-2" data-attachments-wrap></div>
        <div class="space-y-4" data-problems-wrap></div>
    `;

    const attachmentsWrap = block.querySelector('[data-attachments-wrap]');
    const problemWrap = block.querySelector('[data-problems-wrap]');
    const attachments = Array.isArray(section.attachments) ? section.attachments : [];
    const concepts = Array.isArray(section.concepts) ? section.concepts : [];
    const examples = Array.isArray(section.examples) ? section.examples : [];

    if (attachments.length > 0) {
        attachmentsWrap.innerHTML = attachments.map((item) => {
            const label = escapeHtml(item.label || '첨부 파일');
            const href = encodeURI(item.href || '#');
            return `
                <a href="${href}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 rounded-lg border border-sand bg-sand/20 px-3 py-2 text-sm text-forest hover:bg-sand/35">
                    <i class="fa-solid fa-paperclip"></i>
                    ${label}
                </a>
            `;
        }).join('');
    }

    concepts.forEach((problem) => {
        problemWrap.appendChild(createProblemCard(problem, '개념 설명'));
    });

    examples.forEach((problem) => {
        problemWrap.appendChild(createProblemCard(problem, '예제 문제'));
    });

    return { sectionId, title: section.title || `섹션 ${index + 1}`, node: block };
}

async function loadChapter() {
    const params = new URLSearchParams(window.location.search);
    const unit = params.get('unit') || '01';
    const fileName = `unit${unit.padStart(2, '0')}.json`;
    const chapterMeta = document.getElementById('chapterMeta');
    const tocList = document.getElementById('tocList');
    const contentArea = document.getElementById('contentArea');

    try {
        let data = null;

        try {
            const response = await fetch(`${chapterDataBasePath}/${fileName}`);
            if (response.ok) {
                data = await response.json();
            }
        } catch (fetchError) {
            data = null;
        }

        if (!data) {
            data = getOfflineUnitData(unit);
        }

        if (!data) {
            throw new Error('단원 데이터를 찾을 수 없습니다.');
        }

        document.title = `${data.chapterTitle} | Principles of Mathematical Analysis`;
        chapterMeta.textContent = `${data.chapterNumber}. ${data.chapterTitle}`;

        const sections = Array.isArray(data.sections) ? data.sections : [];
        sections.forEach((section, index) => {
            const assembled = createSection(section, index);
            contentArea.appendChild(assembled.node);

            const li = document.createElement('li');
            li.innerHTML = `<a href="#${assembled.sectionId}" class="block rounded-md px-3 py-2 hover:bg-sand/50">${escapeHtml(assembled.title)}</a>`;
            tocList.appendChild(li);
        });

        if (window.MathJax && window.MathJax.typesetPromise) {
            await window.MathJax.typesetPromise();
        }
    } catch (error) {
        console.error(error);
        contentArea.innerHTML = `
            <section class="rounded-2xl border border-red-200 bg-red-50 p-6">
                <h3 class="title-font text-2xl font-semibold text-red-700">데이터 로드 실패</h3>
                <p class="mt-2 text-sm text-red-800">해당 단원의 JSON 파일을 확인해 주세요.</p>
            </section>
        `;
    }
}

loadChapter();
