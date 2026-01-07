window.BQ_ANSWERS['technical-07'] = {
    situation: `
        <p>During my <span class="replaceable">[internship]</span>, I was assigned to build a <span class="replaceable">[data pipeline for ETL processing]</span>. The team used <span class="replaceable">[Apache Airflow]</span>, a technology I had never worked with before. The pipeline needed to be production-ready in <span class="replaceable">[3 weeks]</span>.</p>
        <p>I had Python experience, but workflow orchestration and DAG concepts were completely new to me.</p>
    `,
    task: `
        <p>I needed to <span class="scoring-point">rapidly learn Airflow</span> well enough to build a production-quality pipeline, while still contributing meaningfully to the team during the learning period.</p>
    `,
    action: `
        <p><span class="scoring-point">I structured my learning approach:</span></p>
        <ul>
            <li><span class="scoring-point">1. Foundational Understanding</span> (Days 1-2):
                <ul>
                    <li>Read official <span class="replaceable">[Airflow documentation]</span>—focused on core concepts</li>
                    <li>Watched <span class="replaceable">[2-3 tutorial videos]</span> to see it in action</li>
                    <li>Set up local development environment</li>
                    <li>Understood key concepts: DAGs, operators, sensors, XComs</li>
                </ul>
            </li>
            <li><span class="scoring-point">2. Learn from Existing Code</span> (Days 3-4):
                <ul>
                    <li>Studied existing team pipelines—how did experts structure them?</li>
                    <li>Asked teammates: "What are the gotchas I should know?"</li>
                    <li>Created annotations on existing code to solidify understanding</li>
                </ul>
            </li>
            <li><span class="scoring-point">3. Build Incrementally</span> (Days 5-15):
                <ul>
                    <li>Started with simplest possible DAG—just reading a file</li>
                    <li>Added complexity step by step: transformations, error handling, scheduling</li>
                    <li>Tested each addition before moving on</li>
                    <li>Kept a <span class="replaceable">[learning journal]</span> of issues encountered and solutions</li>
                </ul>
            </li>
            <li><span class="scoring-point">4. Validate with Experts</span> (Ongoing):
                <ul>
                    <li>Requested code reviews from experienced team members</li>
                    <li>Asked specific questions: "Is this the idiomatic way?"</li>
                    <li>Incorporated feedback immediately</li>
                </ul>
            </li>
            <li><span class="scoring-point">5. Apply to Real Project</span> (Days 15-21):
                <ul>
                    <li>Built the actual production pipeline</li>
                    <li>Applied learnings and best practices from experiments</li>
                    <li>Documented my pipeline for future team members</li>
                </ul>
            </li>
        </ul>
    `,
    result: `
        <ul>
            <li>Delivered production pipeline <span class="replaceable">[on schedule]</span></li>
            <li>Pipeline processed <span class="replaceable">[500K+ records daily]</span> without issues</li>
            <li>Code review feedback: "Clean, well-structured, follows team conventions"</li>
            <li>My learning journal became a <span class="replaceable">[team onboarding resource]</span></li>
            <li>Was given <span class="replaceable">[2 more Airflow projects]</span> based on demonstrated competence</li>
        </ul>
        <p><span class="scoring-point">Learning approach framework</span>:</p>
        <ol>
            <li>Foundations (docs, videos) → 2. Context (existing code) → 3. Practice (build simple) → 4. Validate (reviews) → 5. Apply (real project)</li>
        </ol>
    `,
    scoringPoints: [
        'Shows LEARNING AGILITY—picked up new technology quickly',
        'Demonstrates STRUCTURED APPROACH—not random learning',
        'Exhibits HUMILITY—asked for help and feedback',
        'Shows LEVERAGING RESOURCES—used docs, videos, team knowledge',
        'Demonstrates PRACTICAL FOCUS—learned by building',
        'Exhibits DOCUMENTATION—shared learnings with team',
        'Shows DELIVERY—completed actual project successfully'
    ],
    replaceGuide: `
        <p><strong>常见的快速学习技术场景：</strong></p>
        <ul>
            <li>新的编程语言（Go, Rust, Kotlin）</li>
            <li>新的框架（React, Django, Spring）</li>
            <li>新的工具（Docker, Kubernetes, Terraform）</li>
            <li>新的领域（ML/AI, blockchain, mobile）</li>
            <li>新的云服务（AWS Lambda, GCP BigQuery）</li>
        </ul>
        <p><strong>替换关键点：</strong></p>
        <ul>
            <li><strong>技术名称</strong>：你学习的具体技术</li>
            <li><strong>时间线</strong>：你实际的学习周期</li>
            <li><strong>学习资源</strong>：你使用的docs、课程、书籍</li>
            <li><strong>最终交付物</strong>：你构建的实际产品</li>
        </ul>
    `,
    tips: `
        <p><strong>快速学习的框架：</strong></p>
        <ol>
            <li><strong>Theory (20%)</strong>: 官方文档、教程</li>
            <li><strong>Examples (20%)</strong>: 看别人怎么写</li>
            <li><strong>Practice (40%)</strong>: 动手做</li>
            <li><strong>Feedback (20%)</strong>: 请教专家</li>
        </ol>
        <p><strong>加分点：</strong></p>
        <ul>
            <li>展示你不只是被动学，而是主动seek resources</li>
            <li>提到你帮助其他人（文档、分享）</li>
            <li>展示后续你became proficient的证据</li>
        </ul>
    `
};
