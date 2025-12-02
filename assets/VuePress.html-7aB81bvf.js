import{_ as n,c as a,b as e,o as i}from"./app-BUvmViza.js";const l={};function p(c,s){return i(),a("div",null,[...s[0]||(s[0]=[e(`<h1 id="vuepress-快速下载安装指南" tabindex="-1"><a class="header-anchor" href="#vuepress-快速下载安装指南"><span>VuePress 快速下载安装指南</span></a></h1><h2 id="_1-环境要求" tabindex="-1"><a class="header-anchor" href="#_1-环境要求"><span>1. 环境要求</span></a></h2><p>确保你的系统已安装 Node.js (版本 &gt;= 16)</p><div class="language-bash line-numbers-mode" data-highlighter="prismjs" data-ext="sh"><pre><code class="language-bash"><span class="line"><span class="token comment"># 检查 Node.js 版本</span></span>
<span class="line"><span class="token function">node</span> <span class="token parameter variable">-v</span></span>
<span class="line"></span>
<span class="line"><span class="token comment"># 检查 npm 版本</span></span>
<span class="line"><span class="token function">npm</span> <span class="token parameter variable">-v</span></span>
<span class="line"></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="_2-创建并初始化项目" tabindex="-1"><a class="header-anchor" href="#_2-创建并初始化项目"><span>2. 创建并初始化项目</span></a></h2><div class="language-bash line-numbers-mode" data-highlighter="prismjs" data-ext="sh"><pre><code class="language-bash"><span class="line"><span class="token comment"># 创建项目目录</span></span>
<span class="line"><span class="token function">mkdir</span> vuepress-blog <span class="token operator">&amp;&amp;</span> <span class="token builtin class-name">cd</span> vuepress-blog</span>
<span class="line"></span>
<span class="line"><span class="token comment"># 初始化 npm 项目</span></span>
<span class="line"><span class="token function">npm</span> init <span class="token parameter variable">-y</span></span>
<span class="line"></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="_3-安装-vuepress-相关依赖" tabindex="-1"><a class="header-anchor" href="#_3-安装-vuepress-相关依赖"><span>3. 安装 VuePress 相关依赖</span></a></h2><div class="language-bash line-numbers-mode" data-highlighter="prismjs" data-ext="sh"><pre><code class="language-bash"><span class="line"><span class="token comment"># 安装 VuePress v2 和相关依赖</span></span>
<span class="line"><span class="token function">npm</span> <span class="token function">install</span> <span class="token parameter variable">-D</span> vuepress@next @vuepress/client@next vue</span>
<span class="line"></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="_4-创建必要的文件和目录结构" tabindex="-1"><a class="header-anchor" href="#_4-创建必要的文件和目录结构"><span>4. 创建必要的文件和目录结构</span></a></h2><div class="language-bash line-numbers-mode" data-highlighter="prismjs" data-ext="sh"><pre><code class="language-bash"><span class="line"><span class="token comment"># 创建文档目录</span></span>
<span class="line"><span class="token function">mkdir</span> <span class="token parameter variable">-p</span> docs/.vuepress</span>
<span class="line"></span>
<span class="line"><span class="token comment"># 创建首页文件</span></span>
<span class="line"><span class="token function">touch</span> docs/README.md</span>
<span class="line"></span>
<span class="line"><span class="token comment"># 创建配置文件</span></span>
<span class="line"><span class="token function">touch</span> docs/.vuepress/config.js</span>
<span class="line"></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="_5-添加-npm-scripts" tabindex="-1"><a class="header-anchor" href="#_5-添加-npm-scripts"><span>5. 添加 npm scripts</span></a></h2><p>在 package.json 文件中添加以下脚本：</p><div class="language-bash line-numbers-mode" data-highlighter="prismjs" data-ext="sh"><pre><code class="language-bash"><span class="line"><span class="token comment"># 使用 sed 命令添加 scripts（在 Linux/Mac 上）</span></span>
<span class="line"><span class="token function">sed</span> <span class="token parameter variable">-i</span> <span class="token string">&#39;/&quot;scripts&quot;: {/a \\    &quot;docs:dev&quot;: &quot;vuepress dev docs&quot;,\\n    &quot;docs:build&quot;: &quot;vuepress build docs&quot;&#39;</span> package.json</span>
<span class="line"></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="_6-基本配置" tabindex="-1"><a class="header-anchor" href="#_6-基本配置"><span>6. 基本配置</span></a></h2><p>在 docs/.vuepress/config.js 中添加基本配置：</p><div class="language-bash line-numbers-mode" data-highlighter="prismjs" data-ext="sh"><pre><code class="language-bash"><span class="line"><span class="token function">cat</span> <span class="token operator">&gt;</span> docs/.vuepress/config.js <span class="token operator">&lt;&lt;</span> <span class="token string">&#39;EOF&#39;</span>
<span class="line">import { defaultTheme } from &#39;vuepress&#39;</span>
<span class="line"></span>
<span class="line">export default {</span>
<span class="line">  base: &#39;/&#39;,</span>
<span class="line">  title: &#39;我的博客&#39;,</span>
<span class="line">  description: &#39;这是我的个人博客&#39;,</span>
<span class="line">  theme: defaultTheme({</span>
<span class="line">    navbar: [</span>
<span class="line">      { text: &#39;首页&#39;, link: &#39;/&#39; },</span>
<span class="line">      { text: &#39;关于&#39;, link: &#39;/about.html&#39; }</span>
<span class="line">    ]</span>
<span class="line">  })</span>
<span class="line">}</span>
<span class="line">EOF</span></span>
<span class="line"></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="_7-创建首页内容" tabindex="-1"><a class="header-anchor" href="#_7-创建首页内容"><span>7. 创建首页内容</span></a></h2><div class="language-bash line-numbers-mode" data-highlighter="prismjs" data-ext="sh"><pre><code class="language-bash"><span class="line"><span class="token function">cat</span> <span class="token operator">&gt;</span> docs/README.md <span class="token operator">&lt;&lt;</span> <span class="token string">&#39;EOF&#39;</span>
<span class="line"># 欢迎来到我的博客</span>
<span class="line"></span>
<span class="line">## 介绍</span>
<span class="line"></span>
<span class="line">这是使用 VuePress 搭建的个人博客。</span>
<span class="line">EOF</span></span>
<span class="line"></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="_8-本地开发预览" tabindex="-1"><a class="header-anchor" href="#_8-本地开发预览"><span>8. 本地开发预览</span></a></h2><div class="language-bash line-numbers-mode" data-highlighter="prismjs" data-ext="sh"><pre><code class="language-bash"><span class="line"><span class="token comment"># 启动开发服务器</span></span>
<span class="line"><span class="token function">npm</span> run docs:dev</span>
<span class="line"></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="_9-构建静态文件" tabindex="-1"><a class="header-anchor" href="#_9-构建静态文件"><span>9. 构建静态文件</span></a></h2><div class="language-bash line-numbers-mode" data-highlighter="prismjs" data-ext="sh"><pre><code class="language-bash"><span class="line"><span class="token comment"># 构建生产环境静态文件</span></span>
<span class="line"><span class="token function">npm</span> run docs:build</span>
<span class="line"></span>
<span class="line"><span class="token comment"># 构建后的文件将在 docs/.vuepress/dist 目录</span></span>
<span class="line"></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="_10-部署到-github-pages-可选" tabindex="-1"><a class="header-anchor" href="#_10-部署到-github-pages-可选"><span>10. 部署到 GitHub Pages（可选）</span></a></h2><div class="language-bash line-numbers-mode" data-highlighter="prismjs" data-ext="sh"><pre><code class="language-bash"><span class="line"><span class="token comment"># 安装部署工具</span></span>
<span class="line"><span class="token function">npm</span> <span class="token function">install</span> <span class="token parameter variable">-D</span> gh-pages</span>
<span class="line"></span>
<span class="line"><span class="token comment"># 添加部署脚本到 package.json</span></span>
<span class="line"><span class="token function">sed</span> <span class="token parameter variable">-i</span> <span class="token string">&#39;/&quot;scripts&quot;: {/a \\    &quot;docs:deploy&quot;: &quot;npm run docs:build &amp;&amp; gh-pages -d docs/.vuepress/dist&quot;&#39;</span> package.json</span>
<span class="line"></span>
<span class="line"><span class="token comment"># 执行部署</span></span>
<span class="line"><span class="token function">npm</span> run docs:deploy</span>
<span class="line"></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div>`,24)])])}const r=n(l,[["render",p]]),t=JSON.parse('{"path":"/misc/VuePress.html","title":"VuePress 快速下载安装指南","lang":"en-US","frontmatter":{},"git":{},"filePathRelative":"misc/VuePress.md"}');export{r as comp,t as data};
