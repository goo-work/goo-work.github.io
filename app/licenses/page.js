export const metadata = { title: "오픈소스 고지" };

const ITEMS = [
  {
    name: "highlight.js (atom-one-dark 테마 포함)",
    license: "BSD 3-Clause License",
    copyright: "Copyright (c) 2006, Ivan Sagalaev.",
    url: "https://github.com/highlightjs/highlight.js",
  },
  { name: "Next.js", license: "MIT License", copyright: "Copyright (c) 2025 Vercel, Inc.", url: "https://github.com/vercel/next.js" },
  { name: "React, React DOM", license: "MIT License", copyright: "Copyright (c) Meta Platforms, Inc. and affiliates.", url: "https://github.com/facebook/react" },
  { name: "marked", license: "MIT License", copyright: "Copyright (c) 2018+, MarkedJS. Copyright (c) 2011-2018, Christopher Jeffrey.", url: "https://github.com/markedjs/marked" },
  { name: "gray-matter", license: "MIT License", copyright: "Copyright (c) 2014-2018, Jon Schlinkert.", url: "https://github.com/jonschlinkert/gray-matter" },
];

const BSD3 = `Redistribution and use in source and binary forms, with or without modification, are permitted provided that the following conditions are met:

1. Redistributions of source code must retain the above copyright notice, this list of conditions and the following disclaimer.
2. Redistributions in binary form must reproduce the above copyright notice, this list of conditions and the following disclaimer in the documentation and/or other materials provided with the distribution.
3. Neither the name of the copyright holder nor the names of its contributors may be used to endorse or promote products derived from this software without specific prior written permission.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS" AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.`;

const MIT = `Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.`;

export default function LicensesPage() {
  return (
    <article className="post about-page">
      <header className="page-head">
        <h1>오픈소스 고지</h1>
        <p className="hero-desc">이 사이트를 만드는 데 쓴 오픈소스와 라이선스</p>
      </header>
      <div className="post-content">
        <ul>
          {ITEMS.map((item) => (
            <li key={item.name}>
              <strong>{item.name}</strong> · {item.license}
              <br />
              {item.copyright}
              <br />
              <a href={item.url} target="_blank" rel="noopener noreferrer">{item.url}</a>
            </li>
          ))}
        </ul>
        <h2>BSD 3-Clause License</h2>
        <pre style={{ whiteSpace: "pre-wrap" }}>{BSD3}</pre>
        <h2>MIT License</h2>
        <pre style={{ whiteSpace: "pre-wrap" }}>{MIT}</pre>
      </div>
    </article>
  );
}
