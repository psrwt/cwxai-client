import React, { useEffect, useState } from "react";
import { useTheme } from "@/context/ThemeContext";


export default function Test() {

    return(
        <><section class="bg-white text-gray-800 py-20 px-6 md:px-12 lg:px-20">
  <div class="max-w-7xl mx-auto text-center">
    <h2 class="text-3xl md:text-4xl font-extrabold mb-4">🧠 What You’ll Get (and Why You’ll Obsess Over It)</h2>
    <p class="text-lg text-gray-600 mb-12">
      A 20-part AI report that thinks like your cofounder — and cuts like a strategist.
    </p>
  </div>

  <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-10 max-w-7xl mx-auto">
    {/* <!-- Strategy Core --> */}
    <div>
      <h3 class="text-xl font-semibold mb-3">🧩 Strategy Core</h3>
      <ul class="space-y-2 text-sm text-gray-700">
        <li>✔ Executive Summary</li>
        <li>✔ Problem Validation</li>
        <li>✔ CATWOE Analysis</li>
        <li>✔ Unique Selling Proposition</li>
        <li>✔ Business Strategy</li>
      </ul>
    </div>

    {/* <!-- Market Edge --> */}
    <div>
      <h3 class="text-xl font-semibold mb-3">📈 Market Edge</h3>
      <ul class="space-y-2 text-sm text-gray-700">
        <li>✔ Market Analysis</li>
        <li>✔ Market Size Estimation</li>
        <li>✔ SWOT Analysis</li>
        <li>✔ Porter’s Five Forces</li>
        <li>✔ VRIO Framework</li>
        <li>✔ PESTEL Factors</li>
        <li>✔ Competitive Breakdown</li>
      </ul>
    </div>

    {/* <!-- Customer Focus --> */}
    <div>
      <h3 class="text-xl font-semibold mb-3">👥 Customer Focus</h3>
      <ul class="space-y-2 text-sm text-gray-700">
        <li>✔ Customer Persona</li>
        <li>✔ Slogan & Brand Voice</li>
        <li>✔ Social Media Strategy</li>
        <li>✔ Marketing Channels</li>
        <li>✔ Go-To-Market (GTM) Plan</li>
        <li>✔ MVP Blueprint</li>
      </ul>
    </div>

    {/* <!-- Execution Clarity --> */}
    <div>
      <h3 class="text-xl font-semibold mb-3">💰 Execution Clarity</h3>
      <ul class="space-y-2 text-sm text-gray-700">
        <li>✔ Financial Projection</li>
        <li>✔ Industry Insights</li>
        <li>✔ Venture Insights</li>
      </ul>
    </div>
  </div>

  {/* <!-- CTA Button --> */}
  <div class="mt-16 text-center">
    <a href="#generate" class="inline-block bg-indigo-600 text-white font-semibold px-8 py-3 rounded-lg shadow hover:bg-indigo-700 transition">
      Yes, I Want This Level of Clarity →
    </a>
  </div>
</section>

<section class="bg-gray-50 py-16 px-6 md:px-12 lg:px-20 text-gray-800">
  <div class="max-w-4xl mx-auto text-center">
    <h2 class="text-3xl md:text-4xl font-bold mb-6">🎯 Who It's Built For</h2>
    <p class="text-lg text-gray-600 mb-10">CWXAI is for you if:</p>
    <ul class="space-y-4 text-left text-md md:text-lg max-w-xl mx-auto">
      <li class="flex items-start gap-3">
        <span class="text-indigo-600 text-xl">✓</span>
        <span>You’re just starting and don’t want to waste time</span>
      </li>
      <li class="flex items-start gap-3">
        <span class="text-indigo-600 text-xl">✓</span>
        <span>You have 10 ideas and want to know which one to pursue</span>
      </li>
      <li class="flex items-start gap-3">
        <span class="text-indigo-600 text-xl">✓</span>
        <span>You’re serious about thinking like a builder, not a dreamer</span>
      </li>
      <li class="flex items-start gap-3">
        <span class="text-indigo-600 text-xl">✓</span>
        <span>You need insight without hiring consultants or raising funds yet</span>
      </li>
    </ul>
  </div>
</section>
<br></br>
<br></br>
<br></br>
<br></br>
<br></br>
<br></br>
<br></br>
<br></br>
<div class="fixed bottom-0 inset-x-0 bg-indigo-600 text-white px-6 py-4 z-50 shadow-md">
  <div class="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
    <p class="text-base font-medium">
      🧠 Don’t leave your idea in your head. Run it through CWXAI and get real-world clarity today.
    </p>
    <a href="#generate" class="inline-block bg-white text-indigo-600 font-semibold px-6 py-2 rounded-md hover:bg-gray-100 transition">
      Analyze My Idea →
    </a>
  </div>
</div>

</>
    );
}