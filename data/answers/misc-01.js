window.BQ_ANSWERS['misc-01'] = {
    situation: `
        <p>During my <span class="replaceable">[internship]</span>, I was working on a <span class="replaceable">[user onboarding flow]</span>. While reviewing user feedback data, I noticed a pattern: many users were abandoning the signup process at the <span class="replaceable">[email verification step]</span>—about <span class="replaceable">[35% drop-off rate]</span>.</p>
    `,
    task: `
        <p>Although this wasn't my assigned task, I wanted to <span class="scoring-point">investigate and solve this customer pain point</span> that was causing real business impact.</p>
    `,
    action: `
        <p><span class="scoring-point">I took a user-centric approach:</span></p>
        <ul>
            <li><span class="scoring-point">1. Understand the Problem</span>:
                <ul>
                    <li>Analyzed where exactly users dropped off</li>
                    <li>Read support tickets related to signup issues</li>
                    <li>Tested the flow myself and noted friction points</li>
                </ul>
            </li>
            <li><span class="scoring-point">2. Identify Root Causes</span>:
                <ul>
                    <li>Verification emails landed in spam folders</li>
                    <li>Email was slow to arrive (users gave up waiting)</li>
                    <li>No clear indication of what to do next</li>
                </ul>
            </li>
            <li><span class="scoring-point">3. Propose Solutions</span>:
                <ul>
                    <li>Added "Check spam folder" reminder on waiting screen</li>
                    <li>Implemented <span class="replaceable">["Resend email" button]</span> with countdown</li>
                    <li>Added <span class="replaceable">[progress indicator]</span> showing signup was almost complete</li>
                    <li>Worked with backend to improve email delivery speed</li>
                </ul>
            </li>
            <li><span class="scoring-point">4. Validate with Data</span>:
                <ul>
                    <li>A/B tested the changes</li>
                    <li>Monitored drop-off rate after deployment</li>
                </ul>
            </li>
        </ul>
    `,
    result: `
        <ul>
            <li>Drop-off rate at email verification reduced from <span class="replaceable">[35% to 18%]</span></li>
            <li>Estimated <span class="replaceable">[~200 additional signups per week]</span> completed</li>
            <li>Support tickets about signup dropped significantly</li>
            <li>PM praised the initiative: <span class="scoring-point">"You identified and solved a problem we hadn't prioritized"</span></li>
        </ul>
        <p><span class="scoring-point">Key insight</span>: Customer pain points often hide in data—you just need to look for patterns. Small UX improvements can have significant business impact.</p>
    `,
    scoringPoints: [
        'Shows CUSTOMER FOCUS—identified pain point from user perspective',
        'Demonstrates INITIATIVE—wasn\'t assigned, proactively investigated',
        'Exhibits DATA-DRIVEN approach—used metrics to identify and validate',
        'Shows ROOT CAUSE ANALYSIS—found actual reasons for drop-off',
        'Demonstrates IMPACT—quantifiable business improvement',
        'Exhibits OWNERSHIP—end-to-end from identification to solution'
    ],
    replaceGuide: `
        <p><strong>Customer pain point的常见来源：</strong></p>
        <ul>
            <li>用户反馈/survey</li>
            <li>Support tickets</li>
            <li>Analytics data（drop-off, errors）</li>
            <li>自己使用产品的体验</li>
            <li>用户访谈</li>
        </ul>
        <p><strong>替换关键点：</strong></p>
        <ul>
            <li><strong>Pain point</strong>：你发现的具体问题</li>
            <li><strong>发现方式</strong>：你如何identify这个问题</li>
            <li><strong>解决方案</strong>：你做了什么</li>
            <li><strong>量化impact</strong>：改善了多少</li>
        </ul>
    `,
    tips: `
        <p><strong>这道题考察customer obsession</strong></p>
        <ul>
            <li>展示你会主动从用户角度思考</li>
            <li>展示你能用data发现问题</li>
            <li>展示你会采取行动solve it</li>
            <li>最好有quantifiable impact</li>
        </ul>
        <p><strong>如果没有工作经历，可以用：</strong></p>
        <ul>
            <li>开源项目响应user issues</li>
            <li>课程项目中改善user experience</li>
            <li>帮助非技术用户解决问题</li>
        </ul>
    `
};
