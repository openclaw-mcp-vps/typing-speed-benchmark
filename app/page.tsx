export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";

  return (
    <main className="max-w-3xl mx-auto px-6 py-20">
      {/* Hero */}
      <section className="text-center mb-20">
        <div className="inline-block bg-[#161b22] border border-[#30363d] rounded-full px-4 py-1 text-sm text-[#58a6ff] mb-6">
          Developer Productivity Tool
        </div>
        <h1 className="text-4xl font-bold text-white mb-4 leading-tight">
          Compare Typing Speeds Across{" "}
          <span className="text-[#58a6ff]">Programming Languages</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          Benchmark your coding speed and accuracy in Python, JavaScript, Rust, Go, and more.
          Track trends, spot bottlenecks, and become a faster developer.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors"
        >
          Start Benchmarking — $9/mo
        </a>
        <div className="mt-10 bg-[#161b22] border border-[#30363d] rounded-xl p-6 text-left">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-3 h-3 rounded-full bg-[#ff5f57]"></span>
            <span className="w-3 h-3 rounded-full bg-[#febc2e]"></span>
            <span className="w-3 h-3 rounded-full bg-[#28c840]"></span>
            <span className="ml-2 text-xs text-[#8b949e]">challenge.py</span>
          </div>
          <pre className="text-sm text-[#c9d1d9] overflow-x-auto">
            <code>{
`def binary_search(arr, target):
    left, right = 0, len(arr) - 1
    while left <= right:
        mid = (left + right) // 2
        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    return -1`
            }</code>
          </pre>
          <div className="mt-4 flex gap-6 text-sm">
            <span className="text-[#58a6ff]">⚡ 87 WPM</span>
            <span className="text-[#3fb950]">✓ 98.2% accuracy</span>
            <span className="text-[#8b949e]">Python · 42s</span>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-xl p-8 max-w-sm mx-auto">
          <div className="text-center mb-6">
            <div className="text-4xl font-bold text-white mb-1">$9<span className="text-lg font-normal text-[#8b949e]">/mo</span></div>
            <div className="text-[#8b949e] text-sm">Everything included</div>
          </div>
          <ul className="space-y-3 mb-8">
            {[
              "Challenges in 10+ languages & frameworks",
              "Real-time WPM & accuracy tracking",
              "Historical performance analytics",
              "Language-by-language breakdowns",
              "Leaderboard & personal bests",
              "New challenges added weekly"
            ].map((f) => (
              <li key={f} className="flex items-start gap-3 text-sm">
                <span className="text-[#3fb950] mt-0.5">✓</span>
                <span className="text-[#c9d1d9]">{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block text-center bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-6 py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section>
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: "Which programming languages are supported?",
              a: "We support Python, JavaScript, TypeScript, Rust, Go, Java, C++, Ruby, PHP, and Swift — with more added regularly based on user requests."
            },
            {
              q: "How is typing speed calculated for code?",
              a: "We measure words per minute (WPM) using standard 5-character word units, adjusted for code-specific characters like brackets and operators. Accuracy tracks every keystroke against the target snippet."
            },
            {
              q: "Can I cancel my subscription anytime?",
              a: "Yes. Cancel anytime from your billing portal with no questions asked. You keep access until the end of your billing period."
            }
          ].map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-lg p-6">
              <h3 className="font-semibold text-white mb-2">{q}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="mt-20 text-center text-xs text-[#8b949e]">
        © {new Date().getFullYear()} Typing Speed Benchmark. All rights reserved.
      </footer>
    </main>
  );
}
