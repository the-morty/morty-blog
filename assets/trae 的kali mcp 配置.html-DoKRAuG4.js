import{_ as n,c as a,b as i,o as e}from"./app-BUvmViza.js";const l={};function t(p,s){return e(),a("div",null,[...s[0]||(s[0]=[i(`<h1 id="trae-kali-mcp-配置指南" tabindex="-1"><a class="header-anchor" href="#trae-kali-mcp-配置指南"><span>Trae Kali MCP 配置指南</span></a></h1><h2 id="_1-kali-linux-端配置" tabindex="-1"><a class="header-anchor" href="#_1-kali-linux-端配置"><span>1. Kali Linux 端配置</span></a></h2><h3 id="_1-1-下载-kali-server-py" tabindex="-1"><a class="header-anchor" href="#_1-1-下载-kali-server-py"><span>1.1 下载 kali_server.py</span></a></h3><p><a href="https://blog.csdn.net/yang2330648064/article/details/151624610" target="_blank" rel="noopener noreferrer">下载链接</a></p><blockquote><p>提示：文末有完整代码可供复制</p></blockquote><h3 id="_1-2-运行服务器" tabindex="-1"><a class="header-anchor" href="#_1-2-运行服务器"><span>1.2 运行服务器</span></a></h3><div class="language-bash line-numbers-mode" data-highlighter="prismjs" data-ext="sh"><pre><code class="language-bash"><span class="line">python kali_server.py</span>
<span class="line"></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div></div></div><h2 id="_2-本地客户端配置" tabindex="-1"><a class="header-anchor" href="#_2-本地客户端配置"><span>2. 本地客户端配置</span></a></h2><h3 id="_2-1-下载-mcp-server-py" tabindex="-1"><a class="header-anchor" href="#_2-1-下载-mcp-server-py"><span>2.1 下载 mcp_server.py</span></a></h3><p><a href="https://blog.csdn.net/yang2330648064/article/details/151624610" target="_blank" rel="noopener noreferrer">下载链接</a></p><h3 id="_2-2-修改代码" tabindex="-1"><a class="header-anchor" href="#_2-2-修改代码"><span>2.2 修改代码</span></a></h3><h4 id="_2-2-1-标准输出重定向修改" tabindex="-1"><a class="header-anchor" href="#_2-2-1-标准输出重定向修改"><span>2.2.1 标准输出重定向修改</span></a></h4><p>将 <code>sys.stdout</code> 改为 <code>sys.stderr</code></p><h4 id="_2-2-2-运行模式修改" tabindex="-1"><a class="header-anchor" href="#_2-2-2-运行模式修改"><span>2.2.2 运行模式修改</span></a></h4><p>将以下代码：</p><div class="language-python line-numbers-mode" data-highlighter="prismjs" data-ext="py"><pre><code class="language-python"><span class="line">mcp<span class="token punctuation">.</span>run<span class="token punctuation">(</span>transport<span class="token operator">=</span><span class="token string">&quot;streamable-http&quot;</span><span class="token punctuation">,</span> host<span class="token operator">=</span><span class="token string">&quot;0.0.0.0&quot;</span><span class="token punctuation">,</span> port<span class="token operator">=</span><span class="token number">3000</span><span class="token punctuation">,</span> path<span class="token operator">=</span><span class="token string">&quot;/mcp&quot;</span><span class="token punctuation">,</span> log_level<span class="token operator">=</span><span class="token string">&quot;debug&quot;</span><span class="token punctuation">)</span></span>
<span class="line"></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div></div></div><p>修改为：</p><div class="language-python line-numbers-mode" data-highlighter="prismjs" data-ext="py"><pre><code class="language-python"><span class="line">mcp<span class="token punctuation">.</span>run<span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line"></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div></div></div><p>2.3 配置mcp</p><p>在trae中手动添加</p><div class="language-json line-numbers-mode" data-highlighter="prismjs" data-ext="json"><pre><code class="language-json"><span class="line"><span class="token punctuation">{</span></span>
<span class="line">  <span class="token property">&quot;mcpServers&quot;</span><span class="token operator">:</span> <span class="token punctuation">{</span></span>
<span class="line">    <span class="token property">&quot;kali_mcp&quot;</span><span class="token operator">:</span> <span class="token punctuation">{</span></span>
<span class="line">      <span class="token property">&quot;command&quot;</span><span class="token operator">:</span> <span class="token string">&quot;python&quot;</span><span class="token punctuation">,</span></span>
<span class="line">      <span class="token property">&quot;args&quot;</span><span class="token operator">:</span> <span class="token punctuation">[</span></span>
<span class="line">        <span class="token string">&quot;E:\\\\scripts\\\\kali\\\\mcp_server.py&quot;</span><span class="token punctuation">,</span></span>
<span class="line">        <span class="token string">&quot;--server&quot;</span><span class="token punctuation">,</span></span>
<span class="line">        <span class="token string">&quot;http://192.168.0.112:5000/&quot;</span><span class="token punctuation">,</span></span>
<span class="line">        <span class="token string">&quot;--debug&quot;</span></span>
<span class="line">      <span class="token punctuation">]</span></span>
<span class="line">    <span class="token punctuation">}</span></span>
<span class="line">  <span class="token punctuation">}</span></span>
<span class="line"><span class="token punctuation">}</span></span>
<span class="line"></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h3 id="_2-5-运行客户端" tabindex="-1"><a class="header-anchor" href="#_2-5-运行客户端"><span>2.5 运行客户端</span></a></h3><div class="language-bash line-numbers-mode" data-highlighter="prismjs" data-ext="sh"><pre><code class="language-bash"><span class="line">python mcp_server.py <span class="token parameter variable">--server</span> http://kali的ip:5000 <span class="token parameter variable">--debug</span></span>
<span class="line"></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div></div></div><h3 id="_2-6-测试连接" tabindex="-1"><a class="header-anchor" href="#_2-6-测试连接"><span>2.6 测试连接</span></a></h3><p>在智能体中，添加MCP，然后执行测试命令：</p><div class="language-text line-numbers-mode" data-highlighter="prismjs" data-ext="text"><pre><code class="language-text"><span class="line">对192.168.0.1进行常规端口扫描</span>
<span class="line"></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div></div></div><p>如果返回AI总结的结果，则表示连接成功。</p><h2 id="_3-常见问题说明" tabindex="-1"><a class="header-anchor" href="#_3-常见问题说明"><span>3. 常见问题说明</span></a></h2><h3 id="_3-1-连接失败原因分析" tabindex="-1"><a class="header-anchor" href="#_3-1-连接失败原因分析"><span>3.1 连接失败原因分析</span></a></h3><p><strong>问题根源：</strong></p><p>原始脚本的最后一行：</p><div class="language-python line-numbers-mode" data-highlighter="prismjs" data-ext="py"><pre><code class="language-python"><span class="line">mcp<span class="token punctuation">.</span>run<span class="token punctuation">(</span>transport<span class="token operator">=</span><span class="token string">&quot;streamable-http&quot;</span><span class="token punctuation">,</span> host<span class="token operator">=</span><span class="token string">&quot;0.0.0.0&quot;</span><span class="token punctuation">,</span> port<span class="token operator">=</span><span class="token number">3000</span><span class="token punctuation">,</span> path<span class="token operator">=</span><span class="token string">&quot;/mcp&quot;</span><span class="token punctuation">,</span> log_level<span class="token operator">=</span><span class="token string">&quot;debug&quot;</span><span class="token punctuation">)</span></span>
<span class="line"></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div></div></div><p>FastMCP 服务器以 <code>streamable-http</code> 模式运行，这意味着脚本会尝试在 3000 端口上启动一个 HTTP 服务器来等待连接，而不是监听标准输入输出。</p><p>这就产生了通信矛盾：</p><ul><li><strong>客户端 (Claude Desktop)</strong>: 尝试启动进程并通过标准输入输出(stdio)通信</li><li><strong>服务器</strong>: 不监听标准输入输出，而是在 3000 端口等待 HTTP 请求</li></ul><h3 id="_3-2-python-版本要求" tabindex="-1"><a class="header-anchor" href="#_3-2-python-版本要求"><span>3.2 Python 版本要求</span></a></h3><blockquote><p><strong>重要提示：</strong> 使用Python 3.10以上的版本，MCP不支持旧版本。</p></blockquote><h2 id="_4-kali-server-py完整代码" tabindex="-1"><a class="header-anchor" href="#_4-kali-server-py完整代码"><span>4. Kali_Server.py完整代码</span></a></h2><div class="language-python line-numbers-mode" data-highlighter="prismjs" data-ext="py"><pre><code class="language-python"><span class="line"><span class="token comment">#!/usr/bin/env python3</span></span>
<span class="line"></span>
<span class="line"><span class="token comment"># This script connect the MCP AI agent to Kali Linux terminal and API Server.</span></span>
<span class="line"></span>
<span class="line"><span class="token keyword">import</span> argparse</span>
<span class="line"><span class="token keyword">import</span> json</span>
<span class="line"><span class="token keyword">import</span> logging</span>
<span class="line"><span class="token keyword">import</span> os</span>
<span class="line"><span class="token keyword">import</span> subprocess</span>
<span class="line"><span class="token keyword">import</span> sys</span>
<span class="line"><span class="token keyword">import</span> traceback</span>
<span class="line"><span class="token keyword">import</span> threading</span>
<span class="line"><span class="token keyword">import</span> tempfile</span>
<span class="line"><span class="token keyword">import</span> signal</span>
<span class="line"><span class="token keyword">import</span> time</span>
<span class="line"><span class="token keyword">from</span> typing <span class="token keyword">import</span> Dict<span class="token punctuation">,</span> Any<span class="token punctuation">,</span> Optional<span class="token punctuation">,</span> Tuple</span>
<span class="line"><span class="token keyword">from</span> flask <span class="token keyword">import</span> Flask<span class="token punctuation">,</span> request<span class="token punctuation">,</span> jsonify</span>
<span class="line"></span>
<span class="line"><span class="token comment"># Configure logging</span></span>
<span class="line">logging<span class="token punctuation">.</span>basicConfig<span class="token punctuation">(</span></span>
<span class="line">    level<span class="token operator">=</span>logging<span class="token punctuation">.</span>INFO<span class="token punctuation">,</span></span>
<span class="line">    <span class="token builtin">format</span><span class="token operator">=</span><span class="token string">&quot;%(asctime)s [%(levelname)s] %(message)s&quot;</span><span class="token punctuation">,</span></span>
<span class="line">    handlers<span class="token operator">=</span><span class="token punctuation">[</span></span>
<span class="line">        logging<span class="token punctuation">.</span>StreamHandler<span class="token punctuation">(</span>sys<span class="token punctuation">.</span>stdout<span class="token punctuation">)</span></span>
<span class="line">    <span class="token punctuation">]</span></span>
<span class="line"><span class="token punctuation">)</span></span>
<span class="line">logger <span class="token operator">=</span> logging<span class="token punctuation">.</span>getLogger<span class="token punctuation">(</span>__name__<span class="token punctuation">)</span></span>
<span class="line"></span>
<span class="line"><span class="token comment"># Configuration</span></span>
<span class="line">API_PORT <span class="token operator">=</span> <span class="token builtin">int</span><span class="token punctuation">(</span>os<span class="token punctuation">.</span>environ<span class="token punctuation">.</span>get<span class="token punctuation">(</span><span class="token string">&quot;API_PORT&quot;</span><span class="token punctuation">,</span> <span class="token number">5000</span><span class="token punctuation">)</span><span class="token punctuation">)</span></span>
<span class="line">DEBUG_MODE <span class="token operator">=</span> os<span class="token punctuation">.</span>environ<span class="token punctuation">.</span>get<span class="token punctuation">(</span><span class="token string">&quot;DEBUG_MODE&quot;</span><span class="token punctuation">,</span> <span class="token string">&quot;0&quot;</span><span class="token punctuation">)</span><span class="token punctuation">.</span>lower<span class="token punctuation">(</span><span class="token punctuation">)</span> <span class="token keyword">in</span> <span class="token punctuation">(</span><span class="token string">&quot;1&quot;</span><span class="token punctuation">,</span> <span class="token string">&quot;true&quot;</span><span class="token punctuation">,</span> <span class="token string">&quot;yes&quot;</span><span class="token punctuation">,</span> <span class="token string">&quot;y&quot;</span><span class="token punctuation">)</span></span>
<span class="line">COMMAND_TIMEOUT <span class="token operator">=</span> <span class="token number">180</span>  <span class="token comment"># 3 minutes default timeout</span></span>
<span class="line"></span>
<span class="line">app <span class="token operator">=</span> Flask<span class="token punctuation">(</span>__name__<span class="token punctuation">)</span></span>
<span class="line"></span>
<span class="line"><span class="token keyword">class</span> <span class="token class-name">CommandExecutor</span><span class="token punctuation">:</span></span>
<span class="line">    <span class="token triple-quoted-string string">&quot;&quot;&quot;Class to handle command execution with better timeout management&quot;&quot;&quot;</span></span>
<span class="line">    </span>
<span class="line">    <span class="token keyword">def</span> <span class="token function">__init__</span><span class="token punctuation">(</span>self<span class="token punctuation">,</span> command<span class="token punctuation">:</span> <span class="token builtin">str</span><span class="token punctuation">,</span> timeout<span class="token punctuation">:</span> <span class="token builtin">int</span> <span class="token operator">=</span> COMMAND_TIMEOUT<span class="token punctuation">,</span> interactive<span class="token punctuation">:</span> <span class="token builtin">bool</span> <span class="token operator">=</span> <span class="token boolean">False</span><span class="token punctuation">)</span><span class="token punctuation">:</span></span>
<span class="line">        self<span class="token punctuation">.</span>command <span class="token operator">=</span> command</span>
<span class="line">        self<span class="token punctuation">.</span>timeout <span class="token operator">=</span> timeout</span>
<span class="line">        self<span class="token punctuation">.</span>process <span class="token operator">=</span> <span class="token boolean">None</span></span>
<span class="line">        self<span class="token punctuation">.</span>stdout_data <span class="token operator">=</span> <span class="token string">&quot;&quot;</span></span>
<span class="line">        self<span class="token punctuation">.</span>stderr_data <span class="token operator">=</span> <span class="token string">&quot;&quot;</span></span>
<span class="line">        self<span class="token punctuation">.</span>stdout_thread <span class="token operator">=</span> <span class="token boolean">None</span></span>
<span class="line">        self<span class="token punctuation">.</span>stderr_thread <span class="token operator">=</span> <span class="token boolean">None</span></span>
<span class="line">        self<span class="token punctuation">.</span>return_code <span class="token operator">=</span> <span class="token boolean">None</span></span>
<span class="line">        self<span class="token punctuation">.</span>timed_out <span class="token operator">=</span> <span class="token boolean">False</span></span>
<span class="line">        self<span class="token punctuation">.</span>interactive <span class="token operator">=</span> interactive</span>
<span class="line">        </span>
<span class="line">        <span class="token comment"># Check if expect is installed - needed for complex interactive commands</span></span>
<span class="line">        <span class="token keyword">if</span> self<span class="token punctuation">.</span>interactive <span class="token keyword">and</span> <span class="token string">&quot;expect&quot;</span> <span class="token keyword">in</span> command<span class="token punctuation">:</span></span>
<span class="line">            <span class="token keyword">try</span><span class="token punctuation">:</span></span>
<span class="line">                check_expect <span class="token operator">=</span> subprocess<span class="token punctuation">.</span>run<span class="token punctuation">(</span><span class="token punctuation">[</span><span class="token string">&quot;which&quot;</span><span class="token punctuation">,</span> <span class="token string">&quot;expect&quot;</span><span class="token punctuation">]</span><span class="token punctuation">,</span> </span>
<span class="line">                                             stdout<span class="token operator">=</span>subprocess<span class="token punctuation">.</span>PIPE<span class="token punctuation">,</span> </span>
<span class="line">                                             stderr<span class="token operator">=</span>subprocess<span class="token punctuation">.</span>PIPE<span class="token punctuation">)</span></span>
<span class="line">                <span class="token keyword">if</span> check_expect<span class="token punctuation">.</span>returncode <span class="token operator">!=</span> <span class="token number">0</span><span class="token punctuation">:</span></span>
<span class="line">                    logger<span class="token punctuation">.</span>warning<span class="token punctuation">(</span><span class="token string">&quot;&#39;expect&#39; command not found, installing it...&quot;</span><span class="token punctuation">)</span></span>
<span class="line">                    <span class="token comment"># Try to install expect</span></span>
<span class="line">                    install_cmd <span class="token operator">=</span> subprocess<span class="token punctuation">.</span>run<span class="token punctuation">(</span><span class="token punctuation">[</span><span class="token string">&quot;apt-get&quot;</span><span class="token punctuation">,</span> <span class="token string">&quot;install&quot;</span><span class="token punctuation">,</span> <span class="token string">&quot;-y&quot;</span><span class="token punctuation">,</span> <span class="token string">&quot;expect&quot;</span><span class="token punctuation">]</span><span class="token punctuation">,</span></span>
<span class="line">                                                stdout<span class="token operator">=</span>subprocess<span class="token punctuation">.</span>PIPE<span class="token punctuation">,</span></span>
<span class="line">                                                stderr<span class="token operator">=</span>subprocess<span class="token punctuation">.</span>PIPE<span class="token punctuation">)</span></span>
<span class="line">                    <span class="token keyword">if</span> install_cmd<span class="token punctuation">.</span>returncode <span class="token operator">!=</span> <span class="token number">0</span><span class="token punctuation">:</span></span>
<span class="line">                        logger<span class="token punctuation">.</span>error<span class="token punctuation">(</span><span class="token string">&quot;Failed to install &#39;expect&#39;. Some interactive commands may not work properly.&quot;</span><span class="token punctuation">)</span></span>
<span class="line">            <span class="token keyword">except</span> Exception <span class="token keyword">as</span> e<span class="token punctuation">:</span></span>
<span class="line">                logger<span class="token punctuation">.</span>error<span class="token punctuation">(</span><span class="token string-interpolation"><span class="token string">f&quot;Error checking/installing &#39;expect&#39;: </span><span class="token interpolation"><span class="token punctuation">{</span><span class="token builtin">str</span><span class="token punctuation">(</span>e<span class="token punctuation">)</span><span class="token punctuation">}</span></span><span class="token string">&quot;</span></span><span class="token punctuation">)</span></span>
<span class="line">    </span>
<span class="line">    <span class="token keyword">def</span> <span class="token function">_read_stdout</span><span class="token punctuation">(</span>self<span class="token punctuation">)</span><span class="token punctuation">:</span></span>
<span class="line">        <span class="token triple-quoted-string string">&quot;&quot;&quot;Thread function to continuously read stdout&quot;&quot;&quot;</span></span>
<span class="line">        <span class="token keyword">for</span> line <span class="token keyword">in</span> <span class="token builtin">iter</span><span class="token punctuation">(</span>self<span class="token punctuation">.</span>process<span class="token punctuation">.</span>stdout<span class="token punctuation">.</span>readline<span class="token punctuation">,</span> <span class="token string">&#39;&#39;</span><span class="token punctuation">)</span><span class="token punctuation">:</span></span>
<span class="line">            self<span class="token punctuation">.</span>stdout_data <span class="token operator">+=</span> line</span>
<span class="line">            <span class="token keyword">if</span> DEBUG_MODE<span class="token punctuation">:</span></span>
<span class="line">                logger<span class="token punctuation">.</span>debug<span class="token punctuation">(</span><span class="token string-interpolation"><span class="token string">f&quot;STDOUT: </span><span class="token interpolation"><span class="token punctuation">{</span>line<span class="token punctuation">.</span>strip<span class="token punctuation">(</span><span class="token punctuation">)</span><span class="token punctuation">}</span></span><span class="token string">&quot;</span></span><span class="token punctuation">)</span></span>
<span class="line">    </span>
<span class="line">    <span class="token keyword">def</span> <span class="token function">_read_stderr</span><span class="token punctuation">(</span>self<span class="token punctuation">)</span><span class="token punctuation">:</span></span>
<span class="line">        <span class="token triple-quoted-string string">&quot;&quot;&quot;Thread function to continuously read stderr&quot;&quot;&quot;</span></span>
<span class="line">        <span class="token keyword">for</span> line <span class="token keyword">in</span> <span class="token builtin">iter</span><span class="token punctuation">(</span>self<span class="token punctuation">.</span>process<span class="token punctuation">.</span>stderr<span class="token punctuation">.</span>readline<span class="token punctuation">,</span> <span class="token string">&#39;&#39;</span><span class="token punctuation">)</span><span class="token punctuation">:</span></span>
<span class="line">            self<span class="token punctuation">.</span>stderr_data <span class="token operator">+=</span> line</span>
<span class="line">            <span class="token keyword">if</span> DEBUG_MODE<span class="token punctuation">:</span></span>
<span class="line">                logger<span class="token punctuation">.</span>debug<span class="token punctuation">(</span><span class="token string-interpolation"><span class="token string">f&quot;STDERR: </span><span class="token interpolation"><span class="token punctuation">{</span>line<span class="token punctuation">.</span>strip<span class="token punctuation">(</span><span class="token punctuation">)</span><span class="token punctuation">}</span></span><span class="token string">&quot;</span></span><span class="token punctuation">)</span></span>
<span class="line">    </span>
<span class="line">    <span class="token keyword">def</span> <span class="token function">execute</span><span class="token punctuation">(</span>self<span class="token punctuation">)</span> <span class="token operator">-</span><span class="token operator">&gt;</span> Dict<span class="token punctuation">[</span><span class="token builtin">str</span><span class="token punctuation">,</span> Any<span class="token punctuation">]</span><span class="token punctuation">:</span></span>
<span class="line">        <span class="token triple-quoted-string string">&quot;&quot;&quot;Execute the command and handle timeout gracefully&quot;&quot;&quot;</span></span>
<span class="line">        logger<span class="token punctuation">.</span>info<span class="token punctuation">(</span><span class="token string-interpolation"><span class="token string">f&quot;Executing command: </span><span class="token interpolation"><span class="token punctuation">{</span>self<span class="token punctuation">.</span>command<span class="token punctuation">}</span></span><span class="token string">&quot;</span></span><span class="token punctuation">)</span></span>
<span class="line"></span>
<span class="line">        <span class="token comment"># For interactive tools, use a different approach with pseudo-TTY</span></span>
<span class="line">        <span class="token keyword">if</span> self<span class="token punctuation">.</span>interactive<span class="token punctuation">:</span></span>
<span class="line">            <span class="token keyword">return</span> self<span class="token punctuation">.</span>_execute_interactive<span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line">        <span class="token keyword">else</span><span class="token punctuation">:</span></span>
<span class="line">            <span class="token keyword">return</span> self<span class="token punctuation">.</span>_execute_non_interactive<span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line">    </span>
<span class="line">    <span class="token keyword">def</span> <span class="token function">_execute_non_interactive</span><span class="token punctuation">(</span>self<span class="token punctuation">)</span> <span class="token operator">-</span><span class="token operator">&gt;</span> Dict<span class="token punctuation">[</span><span class="token builtin">str</span><span class="token punctuation">,</span> Any<span class="token punctuation">]</span><span class="token punctuation">:</span></span>
<span class="line">        <span class="token triple-quoted-string string">&quot;&quot;&quot;Execute non-interactive command&quot;&quot;&quot;</span></span>
<span class="line">        <span class="token keyword">try</span><span class="token punctuation">:</span></span>
<span class="line">            self<span class="token punctuation">.</span>process <span class="token operator">=</span> subprocess<span class="token punctuation">.</span>Popen<span class="token punctuation">(</span></span>
<span class="line">                self<span class="token punctuation">.</span>command<span class="token punctuation">,</span></span>
<span class="line">                shell<span class="token operator">=</span><span class="token boolean">True</span><span class="token punctuation">,</span></span>
<span class="line">                stdout<span class="token operator">=</span>subprocess<span class="token punctuation">.</span>PIPE<span class="token punctuation">,</span></span>
<span class="line">                stderr<span class="token operator">=</span>subprocess<span class="token punctuation">.</span>PIPE<span class="token punctuation">,</span></span>
<span class="line">                text<span class="token operator">=</span><span class="token boolean">True</span><span class="token punctuation">,</span></span>
<span class="line">                bufsize<span class="token operator">=</span><span class="token number">1</span>  <span class="token comment"># Line buffered</span></span>
<span class="line">            <span class="token punctuation">)</span></span>
<span class="line">            </span>
<span class="line">            <span class="token comment"># Start threads to read output continuously</span></span>
<span class="line">            self<span class="token punctuation">.</span>stdout_thread <span class="token operator">=</span> threading<span class="token punctuation">.</span>Thread<span class="token punctuation">(</span>target<span class="token operator">=</span>self<span class="token punctuation">.</span>_read_stdout<span class="token punctuation">)</span></span>
<span class="line">            self<span class="token punctuation">.</span>stderr_thread <span class="token operator">=</span> threading<span class="token punctuation">.</span>Thread<span class="token punctuation">(</span>target<span class="token operator">=</span>self<span class="token punctuation">.</span>_read_stderr<span class="token punctuation">)</span></span>
<span class="line">            self<span class="token punctuation">.</span>stdout_thread<span class="token punctuation">.</span>daemon <span class="token operator">=</span> <span class="token boolean">True</span></span>
<span class="line">            self<span class="token punctuation">.</span>stderr_thread<span class="token punctuation">.</span>daemon <span class="token operator">=</span> <span class="token boolean">True</span></span>
<span class="line">            self<span class="token punctuation">.</span>stdout_thread<span class="token punctuation">.</span>start<span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line">            self<span class="token punctuation">.</span>stderr_thread<span class="token punctuation">.</span>start<span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line">            </span>
<span class="line">            <span class="token comment"># Wait for the process to complete or timeout</span></span>
<span class="line">            <span class="token keyword">try</span><span class="token punctuation">:</span></span>
<span class="line">                self<span class="token punctuation">.</span>return_code <span class="token operator">=</span> self<span class="token punctuation">.</span>process<span class="token punctuation">.</span>wait<span class="token punctuation">(</span>timeout<span class="token operator">=</span>self<span class="token punctuation">.</span>timeout<span class="token punctuation">)</span></span>
<span class="line">                <span class="token comment"># Process completed, join the threads</span></span>
<span class="line">                self<span class="token punctuation">.</span>stdout_thread<span class="token punctuation">.</span>join<span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line">                self<span class="token punctuation">.</span>stderr_thread<span class="token punctuation">.</span>join<span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line">            <span class="token keyword">except</span> subprocess<span class="token punctuation">.</span>TimeoutExpired<span class="token punctuation">:</span></span>
<span class="line">                <span class="token comment"># Process timed out but we might have partial results</span></span>
<span class="line">                self<span class="token punctuation">.</span>timed_out <span class="token operator">=</span> <span class="token boolean">True</span></span>
<span class="line">                logger<span class="token punctuation">.</span>warning<span class="token punctuation">(</span><span class="token string-interpolation"><span class="token string">f&quot;Command timed out after </span><span class="token interpolation"><span class="token punctuation">{</span>self<span class="token punctuation">.</span>timeout<span class="token punctuation">}</span></span><span class="token string"> seconds. Terminating process.&quot;</span></span><span class="token punctuation">)</span></span>
<span class="line">                </span>
<span class="line">                <span class="token comment"># Try to terminate gracefully first</span></span>
<span class="line">                self<span class="token punctuation">.</span>process<span class="token punctuation">.</span>terminate<span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line">                <span class="token keyword">try</span><span class="token punctuation">:</span></span>
<span class="line">                    self<span class="token punctuation">.</span>process<span class="token punctuation">.</span>wait<span class="token punctuation">(</span>timeout<span class="token operator">=</span><span class="token number">5</span><span class="token punctuation">)</span>  <span class="token comment"># Give it 5 seconds to terminate</span></span>
<span class="line">                <span class="token keyword">except</span> subprocess<span class="token punctuation">.</span>TimeoutExpired<span class="token punctuation">:</span></span>
<span class="line">                    <span class="token comment"># Force kill if it doesn&#39;t terminate</span></span>
<span class="line">                    logger<span class="token punctuation">.</span>warning<span class="token punctuation">(</span><span class="token string">&quot;Process not responding to termination. Killing.&quot;</span><span class="token punctuation">)</span></span>
<span class="line">                    self<span class="token punctuation">.</span>process<span class="token punctuation">.</span>kill<span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line">                </span>
<span class="line">                <span class="token comment"># Update final output</span></span>
<span class="line">                self<span class="token punctuation">.</span>return_code <span class="token operator">=</span> <span class="token operator">-</span><span class="token number">1</span></span>
<span class="line">            </span>
<span class="line">            <span class="token comment"># Always consider it a success if we have output, even with timeout</span></span>
<span class="line">            success <span class="token operator">=</span> <span class="token boolean">True</span> <span class="token keyword">if</span> self<span class="token punctuation">.</span>timed_out <span class="token keyword">and</span> <span class="token punctuation">(</span>self<span class="token punctuation">.</span>stdout_data <span class="token keyword">or</span> self<span class="token punctuation">.</span>stderr_data<span class="token punctuation">)</span> <span class="token keyword">else</span> <span class="token punctuation">(</span>self<span class="token punctuation">.</span>return_code <span class="token operator">==</span> <span class="token number">0</span><span class="token punctuation">)</span></span>
<span class="line">            </span>
<span class="line">            <span class="token keyword">return</span> <span class="token punctuation">{</span></span>
<span class="line">                <span class="token string">&quot;stdout&quot;</span><span class="token punctuation">:</span> self<span class="token punctuation">.</span>stdout_data<span class="token punctuation">,</span></span>
<span class="line">                <span class="token string">&quot;stderr&quot;</span><span class="token punctuation">:</span> self<span class="token punctuation">.</span>stderr_data<span class="token punctuation">,</span></span>
<span class="line">                <span class="token string">&quot;return_code&quot;</span><span class="token punctuation">:</span> self<span class="token punctuation">.</span>return_code<span class="token punctuation">,</span></span>
<span class="line">                <span class="token string">&quot;success&quot;</span><span class="token punctuation">:</span> success<span class="token punctuation">,</span></span>
<span class="line">                <span class="token string">&quot;timed_out&quot;</span><span class="token punctuation">:</span> self<span class="token punctuation">.</span>timed_out<span class="token punctuation">,</span></span>
<span class="line">                <span class="token string">&quot;partial_results&quot;</span><span class="token punctuation">:</span> self<span class="token punctuation">.</span>timed_out <span class="token keyword">and</span> <span class="token punctuation">(</span>self<span class="token punctuation">.</span>stdout_data <span class="token keyword">or</span> self<span class="token punctuation">.</span>stderr_data<span class="token punctuation">)</span></span>
<span class="line">            <span class="token punctuation">}</span></span>
<span class="line">        </span>
<span class="line">        <span class="token keyword">except</span> Exception <span class="token keyword">as</span> e<span class="token punctuation">:</span></span>
<span class="line">            logger<span class="token punctuation">.</span>error<span class="token punctuation">(</span><span class="token string-interpolation"><span class="token string">f&quot;Error executing command: </span><span class="token interpolation"><span class="token punctuation">{</span><span class="token builtin">str</span><span class="token punctuation">(</span>e<span class="token punctuation">)</span><span class="token punctuation">}</span></span><span class="token string">&quot;</span></span><span class="token punctuation">)</span></span>
<span class="line">            logger<span class="token punctuation">.</span>error<span class="token punctuation">(</span>traceback<span class="token punctuation">.</span>format_exc<span class="token punctuation">(</span><span class="token punctuation">)</span><span class="token punctuation">)</span></span>
<span class="line">            <span class="token keyword">return</span> <span class="token punctuation">{</span></span>
<span class="line">                <span class="token string">&quot;stdout&quot;</span><span class="token punctuation">:</span> self<span class="token punctuation">.</span>stdout_data<span class="token punctuation">,</span></span>
<span class="line">                <span class="token string">&quot;stderr&quot;</span><span class="token punctuation">:</span> <span class="token string-interpolation"><span class="token string">f&quot;Error executing command: </span><span class="token interpolation"><span class="token punctuation">{</span><span class="token builtin">str</span><span class="token punctuation">(</span>e<span class="token punctuation">)</span><span class="token punctuation">}</span></span><span class="token string">\\n</span><span class="token interpolation"><span class="token punctuation">{</span>self<span class="token punctuation">.</span>stderr_data<span class="token punctuation">}</span></span><span class="token string">&quot;</span></span><span class="token punctuation">,</span></span>
<span class="line">                <span class="token string">&quot;return_code&quot;</span><span class="token punctuation">:</span> <span class="token operator">-</span><span class="token number">1</span><span class="token punctuation">,</span></span>
<span class="line">                <span class="token string">&quot;success&quot;</span><span class="token punctuation">:</span> <span class="token boolean">False</span><span class="token punctuation">,</span></span>
<span class="line">                <span class="token string">&quot;timed_out&quot;</span><span class="token punctuation">:</span> <span class="token boolean">False</span><span class="token punctuation">,</span></span>
<span class="line">                <span class="token string">&quot;partial_results&quot;</span><span class="token punctuation">:</span> <span class="token builtin">bool</span><span class="token punctuation">(</span>self<span class="token punctuation">.</span>stdout_data <span class="token keyword">or</span> self<span class="token punctuation">.</span>stderr_data<span class="token punctuation">)</span></span>
<span class="line">            <span class="token punctuation">}</span></span>
<span class="line">    </span>
<span class="line">    <span class="token keyword">def</span> <span class="token function">_execute_interactive</span><span class="token punctuation">(</span>self<span class="token punctuation">)</span> <span class="token operator">-</span><span class="token operator">&gt;</span> Dict<span class="token punctuation">[</span><span class="token builtin">str</span><span class="token punctuation">,</span> Any<span class="token punctuation">]</span><span class="token punctuation">:</span></span>
<span class="line">        <span class="token triple-quoted-string string">&quot;&quot;&quot;Execute command that requires a TTY/PTY&quot;&quot;&quot;</span></span>
<span class="line">        temp_output <span class="token operator">=</span> tempfile<span class="token punctuation">.</span>NamedTemporaryFile<span class="token punctuation">(</span>delete<span class="token operator">=</span><span class="token boolean">False</span><span class="token punctuation">,</span> mode<span class="token operator">=</span><span class="token string">&#39;w+&#39;</span><span class="token punctuation">)</span></span>
<span class="line">        temp_name <span class="token operator">=</span> temp_output<span class="token punctuation">.</span>name</span>
<span class="line">        temp_output<span class="token punctuation">.</span>close<span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line">        </span>
<span class="line">        <span class="token keyword">try</span><span class="token punctuation">:</span></span>
<span class="line">            <span class="token comment"># Create command that runs in a PTY and redirects output to our temp file</span></span>
<span class="line">            pty_command <span class="token operator">=</span> <span class="token string-interpolation"><span class="token string">f&quot;script -q -c &#39;</span><span class="token interpolation"><span class="token punctuation">{</span>self<span class="token punctuation">.</span>command<span class="token punctuation">}</span></span><span class="token string">&#39; </span><span class="token interpolation"><span class="token punctuation">{</span>temp_name<span class="token punctuation">}</span></span><span class="token string">&quot;</span></span></span>
<span class="line">            </span>
<span class="line">            <span class="token comment"># Execute the command</span></span>
<span class="line">            process <span class="token operator">=</span> subprocess<span class="token punctuation">.</span>Popen<span class="token punctuation">(</span></span>
<span class="line">                pty_command<span class="token punctuation">,</span></span>
<span class="line">                shell<span class="token operator">=</span><span class="token boolean">True</span><span class="token punctuation">,</span></span>
<span class="line">                preexec_fn<span class="token operator">=</span>os<span class="token punctuation">.</span>setsid  <span class="token comment"># Create new process group for proper kill</span></span>
<span class="line">            <span class="token punctuation">)</span></span>
<span class="line">            </span>
<span class="line">            <span class="token comment"># Wait for timeout or completion</span></span>
<span class="line">            <span class="token keyword">try</span><span class="token punctuation">:</span></span>
<span class="line">                return_code <span class="token operator">=</span> process<span class="token punctuation">.</span>wait<span class="token punctuation">(</span>timeout<span class="token operator">=</span>self<span class="token punctuation">.</span>timeout<span class="token punctuation">)</span></span>
<span class="line">                timed_out <span class="token operator">=</span> <span class="token boolean">False</span></span>
<span class="line">            <span class="token keyword">except</span> subprocess<span class="token punctuation">.</span>TimeoutExpired<span class="token punctuation">:</span></span>
<span class="line">                logger<span class="token punctuation">.</span>warning<span class="token punctuation">(</span><span class="token string-interpolation"><span class="token string">f&quot;Interactive command timed out after </span><span class="token interpolation"><span class="token punctuation">{</span>self<span class="token punctuation">.</span>timeout<span class="token punctuation">}</span></span><span class="token string"> seconds&quot;</span></span><span class="token punctuation">)</span></span>
<span class="line">                <span class="token comment"># Kill the entire process group</span></span>
<span class="line">                os<span class="token punctuation">.</span>killpg<span class="token punctuation">(</span>os<span class="token punctuation">.</span>getpgid<span class="token punctuation">(</span>process<span class="token punctuation">.</span>pid<span class="token punctuation">)</span><span class="token punctuation">,</span> signal<span class="token punctuation">.</span>SIGTERM<span class="token punctuation">)</span></span>
<span class="line">                time<span class="token punctuation">.</span>sleep<span class="token punctuation">(</span><span class="token number">1</span><span class="token punctuation">)</span></span>
<span class="line">                <span class="token keyword">try</span><span class="token punctuation">:</span></span>
<span class="line">                    os<span class="token punctuation">.</span>killpg<span class="token punctuation">(</span>os<span class="token punctuation">.</span>getpgid<span class="token punctuation">(</span>process<span class="token punctuation">.</span>pid<span class="token punctuation">)</span><span class="token punctuation">,</span> signal<span class="token punctuation">.</span>SIGKILL<span class="token punctuation">)</span></span>
<span class="line">                <span class="token keyword">except</span><span class="token punctuation">:</span></span>
<span class="line">                    <span class="token keyword">pass</span></span>
<span class="line">                return_code <span class="token operator">=</span> <span class="token operator">-</span><span class="token number">1</span></span>
<span class="line">                timed_out <span class="token operator">=</span> <span class="token boolean">True</span></span>
<span class="line">            </span>
<span class="line">            <span class="token comment"># Read the captured output</span></span>
<span class="line">            <span class="token keyword">with</span> <span class="token builtin">open</span><span class="token punctuation">(</span>temp_name<span class="token punctuation">,</span> <span class="token string">&#39;r&#39;</span><span class="token punctuation">)</span> <span class="token keyword">as</span> f<span class="token punctuation">:</span></span>
<span class="line">                output <span class="token operator">=</span> f<span class="token punctuation">.</span>read<span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line">            </span>
<span class="line">            <span class="token comment"># Determine success based on output presence even if timed out</span></span>
<span class="line">            success <span class="token operator">=</span> <span class="token boolean">True</span> <span class="token keyword">if</span> timed_out <span class="token keyword">and</span> output <span class="token keyword">else</span> <span class="token punctuation">(</span>return_code <span class="token operator">==</span> <span class="token number">0</span><span class="token punctuation">)</span></span>
<span class="line">            </span>
<span class="line">            <span class="token keyword">return</span> <span class="token punctuation">{</span></span>
<span class="line">                <span class="token string">&quot;stdout&quot;</span><span class="token punctuation">:</span> output<span class="token punctuation">,</span></span>
<span class="line">                <span class="token string">&quot;stderr&quot;</span><span class="token punctuation">:</span> <span class="token string">&quot;&quot;</span><span class="token punctuation">,</span>  <span class="token comment"># All output is captured to stdout with the script command</span></span>
<span class="line">                <span class="token string">&quot;return_code&quot;</span><span class="token punctuation">:</span> return_code<span class="token punctuation">,</span></span>
<span class="line">                <span class="token string">&quot;success&quot;</span><span class="token punctuation">:</span> success<span class="token punctuation">,</span></span>
<span class="line">                <span class="token string">&quot;timed_out&quot;</span><span class="token punctuation">:</span> timed_out<span class="token punctuation">,</span></span>
<span class="line">                <span class="token string">&quot;partial_results&quot;</span><span class="token punctuation">:</span> timed_out <span class="token keyword">and</span> <span class="token builtin">bool</span><span class="token punctuation">(</span>output<span class="token punctuation">)</span></span>
<span class="line">            <span class="token punctuation">}</span></span>
<span class="line">        </span>
<span class="line">        <span class="token keyword">except</span> Exception <span class="token keyword">as</span> e<span class="token punctuation">:</span></span>
<span class="line">            logger<span class="token punctuation">.</span>error<span class="token punctuation">(</span><span class="token string-interpolation"><span class="token string">f&quot;Error executing interactive command: </span><span class="token interpolation"><span class="token punctuation">{</span><span class="token builtin">str</span><span class="token punctuation">(</span>e<span class="token punctuation">)</span><span class="token punctuation">}</span></span><span class="token string">&quot;</span></span><span class="token punctuation">)</span></span>
<span class="line">            logger<span class="token punctuation">.</span>error<span class="token punctuation">(</span>traceback<span class="token punctuation">.</span>format_exc<span class="token punctuation">(</span><span class="token punctuation">)</span><span class="token punctuation">)</span></span>
<span class="line">            <span class="token keyword">return</span> <span class="token punctuation">{</span></span>
<span class="line">                <span class="token string">&quot;stdout&quot;</span><span class="token punctuation">:</span> <span class="token string">&quot;&quot;</span><span class="token punctuation">,</span></span>
<span class="line">                <span class="token string">&quot;stderr&quot;</span><span class="token punctuation">:</span> <span class="token string-interpolation"><span class="token string">f&quot;Error executing interactive command: </span><span class="token interpolation"><span class="token punctuation">{</span><span class="token builtin">str</span><span class="token punctuation">(</span>e<span class="token punctuation">)</span><span class="token punctuation">}</span></span><span class="token string">&quot;</span></span><span class="token punctuation">,</span></span>
<span class="line">                <span class="token string">&quot;return_code&quot;</span><span class="token punctuation">:</span> <span class="token operator">-</span><span class="token number">1</span><span class="token punctuation">,</span></span>
<span class="line">                <span class="token string">&quot;success&quot;</span><span class="token punctuation">:</span> <span class="token boolean">False</span><span class="token punctuation">,</span></span>
<span class="line">                <span class="token string">&quot;timed_out&quot;</span><span class="token punctuation">:</span> <span class="token boolean">False</span><span class="token punctuation">,</span></span>
<span class="line">                <span class="token string">&quot;partial_results&quot;</span><span class="token punctuation">:</span> <span class="token boolean">False</span></span>
<span class="line">            <span class="token punctuation">}</span></span>
<span class="line">        <span class="token keyword">finally</span><span class="token punctuation">:</span></span>
<span class="line">            <span class="token comment"># Clean up temp file</span></span>
<span class="line">            <span class="token keyword">try</span><span class="token punctuation">:</span></span>
<span class="line">                os<span class="token punctuation">.</span>unlink<span class="token punctuation">(</span>temp_name<span class="token punctuation">)</span></span>
<span class="line">            <span class="token keyword">except</span><span class="token punctuation">:</span></span>
<span class="line">                <span class="token keyword">pass</span></span>
<span class="line"></span>
<span class="line"></span>
<span class="line"><span class="token keyword">def</span> <span class="token function">execute_command</span><span class="token punctuation">(</span>command<span class="token punctuation">:</span> <span class="token builtin">str</span><span class="token punctuation">,</span> interactive<span class="token punctuation">:</span> <span class="token builtin">bool</span> <span class="token operator">=</span> <span class="token boolean">False</span><span class="token punctuation">)</span> <span class="token operator">-</span><span class="token operator">&gt;</span> Dict<span class="token punctuation">[</span><span class="token builtin">str</span><span class="token punctuation">,</span> Any<span class="token punctuation">]</span><span class="token punctuation">:</span></span>
<span class="line">    <span class="token triple-quoted-string string">&quot;&quot;&quot;</span>
<span class="line">    Execute a shell command and return the result</span>
<span class="line">    </span>
<span class="line">    Args:</span>
<span class="line">        command: The command to execute</span>
<span class="line">        interactive: Whether the command requires a TTY</span>
<span class="line">        </span>
<span class="line">    Returns:</span>
<span class="line">        A dictionary containing the stdout, stderr, and return code</span>
<span class="line">    &quot;&quot;&quot;</span></span>
<span class="line">    executor <span class="token operator">=</span> CommandExecutor<span class="token punctuation">(</span>command<span class="token punctuation">,</span> interactive<span class="token operator">=</span>interactive<span class="token punctuation">)</span></span>
<span class="line">    <span class="token keyword">return</span> executor<span class="token punctuation">.</span>execute<span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line"></span>
<span class="line"><span class="token comment"># Helper function to determine if a command should be run in interactive mode</span></span>
<span class="line"><span class="token keyword">def</span> <span class="token function">needs_interactive_mode</span><span class="token punctuation">(</span>command<span class="token punctuation">:</span> <span class="token builtin">str</span><span class="token punctuation">)</span> <span class="token operator">-</span><span class="token operator">&gt;</span> <span class="token builtin">bool</span><span class="token punctuation">:</span></span>
<span class="line">    <span class="token triple-quoted-string string">&quot;&quot;&quot;Determine if a command likely needs an interactive TTY session&quot;&quot;&quot;</span></span>
<span class="line">    interactive_tools <span class="token operator">=</span> <span class="token punctuation">[</span></span>
<span class="line">        <span class="token string">&quot;msfconsole&quot;</span><span class="token punctuation">,</span> <span class="token string">&quot;sqlmap&quot;</span><span class="token punctuation">,</span> <span class="token string">&quot;hydra&quot;</span><span class="token punctuation">,</span> <span class="token string">&quot;wpscan&quot;</span><span class="token punctuation">,</span> <span class="token string">&quot;metasploit&quot;</span><span class="token punctuation">,</span></span>
<span class="line">        <span class="token string">&quot;meterpreter&quot;</span><span class="token punctuation">,</span> <span class="token string">&quot;postgresql&quot;</span><span class="token punctuation">,</span> <span class="token string">&quot;mysql&quot;</span><span class="token punctuation">,</span> <span class="token string">&quot;ssh&quot;</span><span class="token punctuation">,</span> <span class="token string">&quot;ftp&quot;</span><span class="token punctuation">,</span> <span class="token string">&quot;telnet&quot;</span></span>
<span class="line">    <span class="token punctuation">]</span></span>
<span class="line">    </span>
<span class="line">    <span class="token keyword">return</span> <span class="token builtin">any</span><span class="token punctuation">(</span>tool <span class="token keyword">in</span> command <span class="token keyword">for</span> tool <span class="token keyword">in</span> interactive_tools<span class="token punctuation">)</span></span>
<span class="line"></span>
<span class="line"></span>
<span class="line"><span class="token decorator annotation punctuation">@app<span class="token punctuation">.</span>route</span><span class="token punctuation">(</span><span class="token string">&quot;/api/command&quot;</span><span class="token punctuation">,</span> methods<span class="token operator">=</span><span class="token punctuation">[</span><span class="token string">&quot;POST&quot;</span><span class="token punctuation">]</span><span class="token punctuation">)</span></span>
<span class="line"><span class="token keyword">def</span> <span class="token function">generic_command</span><span class="token punctuation">(</span><span class="token punctuation">)</span><span class="token punctuation">:</span></span>
<span class="line">    <span class="token triple-quoted-string string">&quot;&quot;&quot;Execute any command provided in the request.&quot;&quot;&quot;</span></span>
<span class="line">    <span class="token keyword">try</span><span class="token punctuation">:</span></span>
<span class="line">        params <span class="token operator">=</span> request<span class="token punctuation">.</span>json</span>
<span class="line">        command <span class="token operator">=</span> params<span class="token punctuation">.</span>get<span class="token punctuation">(</span><span class="token string">&quot;command&quot;</span><span class="token punctuation">,</span> <span class="token string">&quot;&quot;</span><span class="token punctuation">)</span></span>
<span class="line">        force_interactive <span class="token operator">=</span> params<span class="token punctuation">.</span>get<span class="token punctuation">(</span><span class="token string">&quot;interactive&quot;</span><span class="token punctuation">,</span> <span class="token boolean">False</span><span class="token punctuation">)</span></span>
<span class="line">        </span>
<span class="line">        <span class="token keyword">if</span> <span class="token keyword">not</span> command<span class="token punctuation">:</span></span>
<span class="line">            logger<span class="token punctuation">.</span>warning<span class="token punctuation">(</span><span class="token string">&quot;Command endpoint called without command parameter&quot;</span><span class="token punctuation">)</span></span>
<span class="line">            <span class="token keyword">return</span> jsonify<span class="token punctuation">(</span><span class="token punctuation">{</span></span>
<span class="line">                <span class="token string">&quot;error&quot;</span><span class="token punctuation">:</span> <span class="token string">&quot;Command parameter is required&quot;</span></span>
<span class="line">            <span class="token punctuation">}</span><span class="token punctuation">)</span><span class="token punctuation">,</span> <span class="token number">400</span></span>
<span class="line">        </span>
<span class="line">        <span class="token comment"># Determine if command needs interactive mode</span></span>
<span class="line">        interactive <span class="token operator">=</span> force_interactive <span class="token keyword">or</span> needs_interactive_mode<span class="token punctuation">(</span>command<span class="token punctuation">)</span></span>
<span class="line">        logger<span class="token punctuation">.</span>info<span class="token punctuation">(</span><span class="token string-interpolation"><span class="token string">f&quot;Running command in </span><span class="token interpolation"><span class="token punctuation">{</span><span class="token string">&#39;interactive&#39;</span> <span class="token keyword">if</span> interactive <span class="token keyword">else</span> <span class="token string">&#39;non-interactive&#39;</span><span class="token punctuation">}</span></span><span class="token string"> mode&quot;</span></span><span class="token punctuation">)</span></span>
<span class="line">        </span>
<span class="line">        result <span class="token operator">=</span> execute_command<span class="token punctuation">(</span>command<span class="token punctuation">,</span> interactive<span class="token operator">=</span>interactive<span class="token punctuation">)</span></span>
<span class="line">        <span class="token keyword">return</span> jsonify<span class="token punctuation">(</span>result<span class="token punctuation">)</span></span>
<span class="line">    <span class="token keyword">except</span> Exception <span class="token keyword">as</span> e<span class="token punctuation">:</span></span>
<span class="line">        logger<span class="token punctuation">.</span>error<span class="token punctuation">(</span><span class="token string-interpolation"><span class="token string">f&quot;Error in command endpoint: </span><span class="token interpolation"><span class="token punctuation">{</span><span class="token builtin">str</span><span class="token punctuation">(</span>e<span class="token punctuation">)</span><span class="token punctuation">}</span></span><span class="token string">&quot;</span></span><span class="token punctuation">)</span></span>
<span class="line">        logger<span class="token punctuation">.</span>error<span class="token punctuation">(</span>traceback<span class="token punctuation">.</span>format_exc<span class="token punctuation">(</span><span class="token punctuation">)</span><span class="token punctuation">)</span></span>
<span class="line">        <span class="token keyword">return</span> jsonify<span class="token punctuation">(</span><span class="token punctuation">{</span></span>
<span class="line">            <span class="token string">&quot;error&quot;</span><span class="token punctuation">:</span> <span class="token string-interpolation"><span class="token string">f&quot;Server error: </span><span class="token interpolation"><span class="token punctuation">{</span><span class="token builtin">str</span><span class="token punctuation">(</span>e<span class="token punctuation">)</span><span class="token punctuation">}</span></span><span class="token string">&quot;</span></span></span>
<span class="line">        <span class="token punctuation">}</span><span class="token punctuation">)</span><span class="token punctuation">,</span> <span class="token number">500</span></span>
<span class="line"></span>
<span class="line"></span>
<span class="line"><span class="token decorator annotation punctuation">@app<span class="token punctuation">.</span>route</span><span class="token punctuation">(</span><span class="token string">&quot;/api/tools/nmap&quot;</span><span class="token punctuation">,</span> methods<span class="token operator">=</span><span class="token punctuation">[</span><span class="token string">&quot;POST&quot;</span><span class="token punctuation">]</span><span class="token punctuation">)</span></span>
<span class="line"><span class="token keyword">def</span> <span class="token function">nmap</span><span class="token punctuation">(</span><span class="token punctuation">)</span><span class="token punctuation">:</span></span>
<span class="line">    <span class="token triple-quoted-string string">&quot;&quot;&quot;Execute nmap scan with the provided parameters.&quot;&quot;&quot;</span></span>
<span class="line">    <span class="token keyword">try</span><span class="token punctuation">:</span></span>
<span class="line">        params <span class="token operator">=</span> request<span class="token punctuation">.</span>json</span>
<span class="line">        target <span class="token operator">=</span> params<span class="token punctuation">.</span>get<span class="token punctuation">(</span><span class="token string">&quot;target&quot;</span><span class="token punctuation">,</span> <span class="token string">&quot;&quot;</span><span class="token punctuation">)</span></span>
<span class="line">        scan_type <span class="token operator">=</span> params<span class="token punctuation">.</span>get<span class="token punctuation">(</span><span class="token string">&quot;scan_type&quot;</span><span class="token punctuation">,</span> <span class="token string">&quot;-sCV&quot;</span><span class="token punctuation">)</span></span>
<span class="line">        ports <span class="token operator">=</span> params<span class="token punctuation">.</span>get<span class="token punctuation">(</span><span class="token string">&quot;ports&quot;</span><span class="token punctuation">,</span> <span class="token string">&quot;&quot;</span><span class="token punctuation">)</span></span>
<span class="line">        additional_args <span class="token operator">=</span> params<span class="token punctuation">.</span>get<span class="token punctuation">(</span><span class="token string">&quot;additional_args&quot;</span><span class="token punctuation">,</span> <span class="token string">&quot;-T4 -Pn&quot;</span><span class="token punctuation">)</span></span>
<span class="line">        </span>
<span class="line">        <span class="token keyword">if</span> <span class="token keyword">not</span> target<span class="token punctuation">:</span></span>
<span class="line">            logger<span class="token punctuation">.</span>warning<span class="token punctuation">(</span><span class="token string">&quot;Nmap called without target parameter&quot;</span><span class="token punctuation">)</span></span>
<span class="line">            <span class="token keyword">return</span> jsonify<span class="token punctuation">(</span><span class="token punctuation">{</span></span>
<span class="line">                <span class="token string">&quot;error&quot;</span><span class="token punctuation">:</span> <span class="token string">&quot;Target parameter is required&quot;</span></span>
<span class="line">            <span class="token punctuation">}</span><span class="token punctuation">)</span><span class="token punctuation">,</span> <span class="token number">400</span>        </span>
<span class="line">        </span>
<span class="line">        command <span class="token operator">=</span> <span class="token string-interpolation"><span class="token string">f&quot;nmap </span><span class="token interpolation"><span class="token punctuation">{</span>scan_type<span class="token punctuation">}</span></span><span class="token string">&quot;</span></span></span>
<span class="line">        </span>
<span class="line">        <span class="token keyword">if</span> ports<span class="token punctuation">:</span></span>
<span class="line">            command <span class="token operator">+=</span> <span class="token string-interpolation"><span class="token string">f&quot; -p </span><span class="token interpolation"><span class="token punctuation">{</span>ports<span class="token punctuation">}</span></span><span class="token string">&quot;</span></span></span>
<span class="line">        </span>
<span class="line">        <span class="token keyword">if</span> additional_args<span class="token punctuation">:</span></span>
<span class="line">            <span class="token comment"># Basic validation for additional args - more sophisticated validation would be better</span></span>
<span class="line">            command <span class="token operator">+=</span> <span class="token string-interpolation"><span class="token string">f&quot; </span><span class="token interpolation"><span class="token punctuation">{</span>additional_args<span class="token punctuation">}</span></span><span class="token string">&quot;</span></span></span>
<span class="line">        </span>
<span class="line">        command <span class="token operator">+=</span> <span class="token string-interpolation"><span class="token string">f&quot; </span><span class="token interpolation"><span class="token punctuation">{</span>target<span class="token punctuation">}</span></span><span class="token string">&quot;</span></span></span>
<span class="line">        </span>
<span class="line">        result <span class="token operator">=</span> execute_command<span class="token punctuation">(</span>command<span class="token punctuation">)</span></span>
<span class="line">        <span class="token keyword">return</span> jsonify<span class="token punctuation">(</span>result<span class="token punctuation">)</span></span>
<span class="line">    <span class="token keyword">except</span> Exception <span class="token keyword">as</span> e<span class="token punctuation">:</span></span>
<span class="line">        logger<span class="token punctuation">.</span>error<span class="token punctuation">(</span><span class="token string-interpolation"><span class="token string">f&quot;Error in nmap endpoint: </span><span class="token interpolation"><span class="token punctuation">{</span><span class="token builtin">str</span><span class="token punctuation">(</span>e<span class="token punctuation">)</span><span class="token punctuation">}</span></span><span class="token string">&quot;</span></span><span class="token punctuation">)</span></span>
<span class="line">        logger<span class="token punctuation">.</span>error<span class="token punctuation">(</span>traceback<span class="token punctuation">.</span>format_exc<span class="token punctuation">(</span><span class="token punctuation">)</span><span class="token punctuation">)</span></span>
<span class="line">        <span class="token keyword">return</span> jsonify<span class="token punctuation">(</span><span class="token punctuation">{</span></span>
<span class="line">            <span class="token string">&quot;error&quot;</span><span class="token punctuation">:</span> <span class="token string-interpolation"><span class="token string">f&quot;Server error: </span><span class="token interpolation"><span class="token punctuation">{</span><span class="token builtin">str</span><span class="token punctuation">(</span>e<span class="token punctuation">)</span><span class="token punctuation">}</span></span><span class="token string">&quot;</span></span></span>
<span class="line">        <span class="token punctuation">}</span><span class="token punctuation">)</span><span class="token punctuation">,</span> <span class="token number">500</span></span>
<span class="line"></span>
<span class="line"><span class="token decorator annotation punctuation">@app<span class="token punctuation">.</span>route</span><span class="token punctuation">(</span><span class="token string">&quot;/api/tools/gobuster&quot;</span><span class="token punctuation">,</span> methods<span class="token operator">=</span><span class="token punctuation">[</span><span class="token string">&quot;POST&quot;</span><span class="token punctuation">]</span><span class="token punctuation">)</span></span>
<span class="line"><span class="token keyword">def</span> <span class="token function">gobuster</span><span class="token punctuation">(</span><span class="token punctuation">)</span><span class="token punctuation">:</span></span>
<span class="line">    <span class="token triple-quoted-string string">&quot;&quot;&quot;Execute gobuster with the provided parameters.&quot;&quot;&quot;</span></span>
<span class="line">    <span class="token keyword">try</span><span class="token punctuation">:</span></span>
<span class="line">        params <span class="token operator">=</span> request<span class="token punctuation">.</span>json</span>
<span class="line">        url <span class="token operator">=</span> params<span class="token punctuation">.</span>get<span class="token punctuation">(</span><span class="token string">&quot;url&quot;</span><span class="token punctuation">,</span> <span class="token string">&quot;&quot;</span><span class="token punctuation">)</span></span>
<span class="line">        mode <span class="token operator">=</span> params<span class="token punctuation">.</span>get<span class="token punctuation">(</span><span class="token string">&quot;mode&quot;</span><span class="token punctuation">,</span> <span class="token string">&quot;dir&quot;</span><span class="token punctuation">)</span></span>
<span class="line">        wordlist <span class="token operator">=</span> params<span class="token punctuation">.</span>get<span class="token punctuation">(</span><span class="token string">&quot;wordlist&quot;</span><span class="token punctuation">,</span> <span class="token string">&quot;/usr/share/wordlists/dirb/common.txt&quot;</span><span class="token punctuation">)</span></span>
<span class="line">        additional_args <span class="token operator">=</span> params<span class="token punctuation">.</span>get<span class="token punctuation">(</span><span class="token string">&quot;additional_args&quot;</span><span class="token punctuation">,</span> <span class="token string">&quot;&quot;</span><span class="token punctuation">)</span></span>
<span class="line">        </span>
<span class="line">        <span class="token keyword">if</span> <span class="token keyword">not</span> url<span class="token punctuation">:</span></span>
<span class="line">            logger<span class="token punctuation">.</span>warning<span class="token punctuation">(</span><span class="token string">&quot;Gobuster called without URL parameter&quot;</span><span class="token punctuation">)</span></span>
<span class="line">            <span class="token keyword">return</span> jsonify<span class="token punctuation">(</span><span class="token punctuation">{</span></span>
<span class="line">                <span class="token string">&quot;error&quot;</span><span class="token punctuation">:</span> <span class="token string">&quot;URL parameter is required&quot;</span></span>
<span class="line">            <span class="token punctuation">}</span><span class="token punctuation">)</span><span class="token punctuation">,</span> <span class="token number">400</span></span>
<span class="line">        </span>
<span class="line">        <span class="token comment"># Validate mode</span></span>
<span class="line">        <span class="token keyword">if</span> mode <span class="token keyword">not</span> <span class="token keyword">in</span> <span class="token punctuation">[</span><span class="token string">&quot;dir&quot;</span><span class="token punctuation">,</span> <span class="token string">&quot;dns&quot;</span><span class="token punctuation">,</span> <span class="token string">&quot;fuzz&quot;</span><span class="token punctuation">,</span> <span class="token string">&quot;vhost&quot;</span><span class="token punctuation">]</span><span class="token punctuation">:</span></span>
<span class="line">            logger<span class="token punctuation">.</span>warning<span class="token punctuation">(</span><span class="token string-interpolation"><span class="token string">f&quot;Invalid gobuster mode: </span><span class="token interpolation"><span class="token punctuation">{</span>mode<span class="token punctuation">}</span></span><span class="token string">&quot;</span></span><span class="token punctuation">)</span></span>
<span class="line">            <span class="token keyword">return</span> jsonify<span class="token punctuation">(</span><span class="token punctuation">{</span></span>
<span class="line">                <span class="token string">&quot;error&quot;</span><span class="token punctuation">:</span> <span class="token string-interpolation"><span class="token string">f&quot;Invalid mode: </span><span class="token interpolation"><span class="token punctuation">{</span>mode<span class="token punctuation">}</span></span><span class="token string">. Must be one of: dir, dns, fuzz, vhost&quot;</span></span></span>
<span class="line">            <span class="token punctuation">}</span><span class="token punctuation">)</span><span class="token punctuation">,</span> <span class="token number">400</span></span>
<span class="line">        </span>
<span class="line">        command <span class="token operator">=</span> <span class="token string-interpolation"><span class="token string">f&quot;gobuster </span><span class="token interpolation"><span class="token punctuation">{</span>mode<span class="token punctuation">}</span></span><span class="token string"> -u </span><span class="token interpolation"><span class="token punctuation">{</span>url<span class="token punctuation">}</span></span><span class="token string"> -w </span><span class="token interpolation"><span class="token punctuation">{</span>wordlist<span class="token punctuation">}</span></span><span class="token string">&quot;</span></span></span>
<span class="line">        </span>
<span class="line">        <span class="token keyword">if</span> additional_args<span class="token punctuation">:</span></span>
<span class="line">            command <span class="token operator">+=</span> <span class="token string-interpolation"><span class="token string">f&quot; </span><span class="token interpolation"><span class="token punctuation">{</span>additional_args<span class="token punctuation">}</span></span><span class="token string">&quot;</span></span></span>
<span class="line">        </span>
<span class="line">        result <span class="token operator">=</span> execute_command<span class="token punctuation">(</span>command<span class="token punctuation">)</span></span>
<span class="line">        <span class="token keyword">return</span> jsonify<span class="token punctuation">(</span>result<span class="token punctuation">)</span></span>
<span class="line">    <span class="token keyword">except</span> Exception <span class="token keyword">as</span> e<span class="token punctuation">:</span></span>
<span class="line">        logger<span class="token punctuation">.</span>error<span class="token punctuation">(</span><span class="token string-interpolation"><span class="token string">f&quot;Error in gobuster endpoint: </span><span class="token interpolation"><span class="token punctuation">{</span><span class="token builtin">str</span><span class="token punctuation">(</span>e<span class="token punctuation">)</span><span class="token punctuation">}</span></span><span class="token string">&quot;</span></span><span class="token punctuation">)</span></span>
<span class="line">        logger<span class="token punctuation">.</span>error<span class="token punctuation">(</span>traceback<span class="token punctuation">.</span>format_exc<span class="token punctuation">(</span><span class="token punctuation">)</span><span class="token punctuation">)</span></span>
<span class="line">        <span class="token keyword">return</span> jsonify<span class="token punctuation">(</span><span class="token punctuation">{</span></span>
<span class="line">            <span class="token string">&quot;error&quot;</span><span class="token punctuation">:</span> <span class="token string-interpolation"><span class="token string">f&quot;Server error: </span><span class="token interpolation"><span class="token punctuation">{</span><span class="token builtin">str</span><span class="token punctuation">(</span>e<span class="token punctuation">)</span><span class="token punctuation">}</span></span><span class="token string">&quot;</span></span></span>
<span class="line">        <span class="token punctuation">}</span><span class="token punctuation">)</span><span class="token punctuation">,</span> <span class="token number">500</span></span>
<span class="line"></span>
<span class="line"><span class="token decorator annotation punctuation">@app<span class="token punctuation">.</span>route</span><span class="token punctuation">(</span><span class="token string">&quot;/api/tools/dirb&quot;</span><span class="token punctuation">,</span> methods<span class="token operator">=</span><span class="token punctuation">[</span><span class="token string">&quot;POST&quot;</span><span class="token punctuation">]</span><span class="token punctuation">)</span></span>
<span class="line"><span class="token keyword">def</span> <span class="token function">dirb</span><span class="token punctuation">(</span><span class="token punctuation">)</span><span class="token punctuation">:</span></span>
<span class="line">    <span class="token triple-quoted-string string">&quot;&quot;&quot;Execute dirb with the provided parameters.&quot;&quot;&quot;</span></span>
<span class="line">    <span class="token keyword">try</span><span class="token punctuation">:</span></span>
<span class="line">        params <span class="token operator">=</span> request<span class="token punctuation">.</span>json</span>
<span class="line">        url <span class="token operator">=</span> params<span class="token punctuation">.</span>get<span class="token punctuation">(</span><span class="token string">&quot;url&quot;</span><span class="token punctuation">,</span> <span class="token string">&quot;&quot;</span><span class="token punctuation">)</span></span>
<span class="line">        wordlist <span class="token operator">=</span> params<span class="token punctuation">.</span>get<span class="token punctuation">(</span><span class="token string">&quot;wordlist&quot;</span><span class="token punctuation">,</span> <span class="token string">&quot;/usr/share/wordlists/dirb/common.txt&quot;</span><span class="token punctuation">)</span></span>
<span class="line">        additional_args <span class="token operator">=</span> params<span class="token punctuation">.</span>get<span class="token punctuation">(</span><span class="token string">&quot;additional_args&quot;</span><span class="token punctuation">,</span> <span class="token string">&quot;&quot;</span><span class="token punctuation">)</span></span>
<span class="line">        </span>
<span class="line">        <span class="token keyword">if</span> <span class="token keyword">not</span> url<span class="token punctuation">:</span></span>
<span class="line">            logger<span class="token punctuation">.</span>warning<span class="token punctuation">(</span><span class="token string">&quot;Dirb called without URL parameter&quot;</span><span class="token punctuation">)</span></span>
<span class="line">            <span class="token keyword">return</span> jsonify<span class="token punctuation">(</span><span class="token punctuation">{</span></span>
<span class="line">                <span class="token string">&quot;error&quot;</span><span class="token punctuation">:</span> <span class="token string">&quot;URL parameter is required&quot;</span></span>
<span class="line">            <span class="token punctuation">}</span><span class="token punctuation">)</span><span class="token punctuation">,</span> <span class="token number">400</span></span>
<span class="line">        </span>
<span class="line">        command <span class="token operator">=</span> <span class="token string-interpolation"><span class="token string">f&quot;dirb </span><span class="token interpolation"><span class="token punctuation">{</span>url<span class="token punctuation">}</span></span><span class="token string"> </span><span class="token interpolation"><span class="token punctuation">{</span>wordlist<span class="token punctuation">}</span></span><span class="token string">&quot;</span></span></span>
<span class="line">        </span>
<span class="line">        <span class="token keyword">if</span> additional_args<span class="token punctuation">:</span></span>
<span class="line">            command <span class="token operator">+=</span> <span class="token string-interpolation"><span class="token string">f&quot; </span><span class="token interpolation"><span class="token punctuation">{</span>additional_args<span class="token punctuation">}</span></span><span class="token string">&quot;</span></span></span>
<span class="line">        </span>
<span class="line">        result <span class="token operator">=</span> execute_command<span class="token punctuation">(</span>command<span class="token punctuation">)</span></span>
<span class="line">        <span class="token keyword">return</span> jsonify<span class="token punctuation">(</span>result<span class="token punctuation">)</span></span>
<span class="line">    <span class="token keyword">except</span> Exception <span class="token keyword">as</span> e<span class="token punctuation">:</span></span>
<span class="line">        logger<span class="token punctuation">.</span>error<span class="token punctuation">(</span><span class="token string-interpolation"><span class="token string">f&quot;Error in dirb endpoint: </span><span class="token interpolation"><span class="token punctuation">{</span><span class="token builtin">str</span><span class="token punctuation">(</span>e<span class="token punctuation">)</span><span class="token punctuation">}</span></span><span class="token string">&quot;</span></span><span class="token punctuation">)</span></span>
<span class="line">        logger<span class="token punctuation">.</span>error<span class="token punctuation">(</span>traceback<span class="token punctuation">.</span>format_exc<span class="token punctuation">(</span><span class="token punctuation">)</span><span class="token punctuation">)</span></span>
<span class="line">        <span class="token keyword">return</span> jsonify<span class="token punctuation">(</span><span class="token punctuation">{</span></span>
<span class="line">            <span class="token string">&quot;error&quot;</span><span class="token punctuation">:</span> <span class="token string-interpolation"><span class="token string">f&quot;Server error: </span><span class="token interpolation"><span class="token punctuation">{</span><span class="token builtin">str</span><span class="token punctuation">(</span>e<span class="token punctuation">)</span><span class="token punctuation">}</span></span><span class="token string">&quot;</span></span></span>
<span class="line">        <span class="token punctuation">}</span><span class="token punctuation">)</span><span class="token punctuation">,</span> <span class="token number">500</span></span>
<span class="line"></span>
<span class="line"><span class="token decorator annotation punctuation">@app<span class="token punctuation">.</span>route</span><span class="token punctuation">(</span><span class="token string">&quot;/api/tools/nikto&quot;</span><span class="token punctuation">,</span> methods<span class="token operator">=</span><span class="token punctuation">[</span><span class="token string">&quot;POST&quot;</span><span class="token punctuation">]</span><span class="token punctuation">)</span></span>
<span class="line"><span class="token keyword">def</span> <span class="token function">nikto</span><span class="token punctuation">(</span><span class="token punctuation">)</span><span class="token punctuation">:</span></span>
<span class="line">    <span class="token triple-quoted-string string">&quot;&quot;&quot;Execute nikto with the provided parameters.&quot;&quot;&quot;</span></span>
<span class="line">    <span class="token keyword">try</span><span class="token punctuation">:</span></span>
<span class="line">        params <span class="token operator">=</span> request<span class="token punctuation">.</span>json</span>
<span class="line">        target <span class="token operator">=</span> params<span class="token punctuation">.</span>get<span class="token punctuation">(</span><span class="token string">&quot;target&quot;</span><span class="token punctuation">,</span> <span class="token string">&quot;&quot;</span><span class="token punctuation">)</span></span>
<span class="line">        additional_args <span class="token operator">=</span> params<span class="token punctuation">.</span>get<span class="token punctuation">(</span><span class="token string">&quot;additional_args&quot;</span><span class="token punctuation">,</span> <span class="token string">&quot;&quot;</span><span class="token punctuation">)</span></span>
<span class="line">        </span>
<span class="line">        <span class="token keyword">if</span> <span class="token keyword">not</span> target<span class="token punctuation">:</span></span>
<span class="line">            logger<span class="token punctuation">.</span>warning<span class="token punctuation">(</span><span class="token string">&quot;Nikto called without target parameter&quot;</span><span class="token punctuation">)</span></span>
<span class="line">            <span class="token keyword">return</span> jsonify<span class="token punctuation">(</span><span class="token punctuation">{</span></span>
<span class="line">                <span class="token string">&quot;error&quot;</span><span class="token punctuation">:</span> <span class="token string">&quot;Target parameter is required&quot;</span></span>
<span class="line">            <span class="token punctuation">}</span><span class="token punctuation">)</span><span class="token punctuation">,</span> <span class="token number">400</span></span>
<span class="line">        </span>
<span class="line">        command <span class="token operator">=</span> <span class="token string-interpolation"><span class="token string">f&quot;nikto -h </span><span class="token interpolation"><span class="token punctuation">{</span>target<span class="token punctuation">}</span></span><span class="token string">&quot;</span></span></span>
<span class="line">        </span>
<span class="line">        <span class="token keyword">if</span> additional_args<span class="token punctuation">:</span></span>
<span class="line">            command <span class="token operator">+=</span> <span class="token string-interpolation"><span class="token string">f&quot; </span><span class="token interpolation"><span class="token punctuation">{</span>additional_args<span class="token punctuation">}</span></span><span class="token string">&quot;</span></span></span>
<span class="line">        </span>
<span class="line">        result <span class="token operator">=</span> execute_command<span class="token punctuation">(</span>command<span class="token punctuation">)</span></span>
<span class="line">        <span class="token keyword">return</span> jsonify<span class="token punctuation">(</span>result<span class="token punctuation">)</span></span>
<span class="line">    <span class="token keyword">except</span> Exception <span class="token keyword">as</span> e<span class="token punctuation">:</span></span>
<span class="line">        logger<span class="token punctuation">.</span>error<span class="token punctuation">(</span><span class="token string-interpolation"><span class="token string">f&quot;Error in nikto endpoint: </span><span class="token interpolation"><span class="token punctuation">{</span><span class="token builtin">str</span><span class="token punctuation">(</span>e<span class="token punctuation">)</span><span class="token punctuation">}</span></span><span class="token string">&quot;</span></span><span class="token punctuation">)</span></span>
<span class="line">        logger<span class="token punctuation">.</span>error<span class="token punctuation">(</span>traceback<span class="token punctuation">.</span>format_exc<span class="token punctuation">(</span><span class="token punctuation">)</span><span class="token punctuation">)</span></span>
<span class="line">        <span class="token keyword">return</span> jsonify<span class="token punctuation">(</span><span class="token punctuation">{</span></span>
<span class="line">            <span class="token string">&quot;error&quot;</span><span class="token punctuation">:</span> <span class="token string-interpolation"><span class="token string">f&quot;Server error: </span><span class="token interpolation"><span class="token punctuation">{</span><span class="token builtin">str</span><span class="token punctuation">(</span>e<span class="token punctuation">)</span><span class="token punctuation">}</span></span><span class="token string">&quot;</span></span></span>
<span class="line">        <span class="token punctuation">}</span><span class="token punctuation">)</span><span class="token punctuation">,</span> <span class="token number">500</span></span>
<span class="line"></span>
<span class="line"><span class="token decorator annotation punctuation">@app<span class="token punctuation">.</span>route</span><span class="token punctuation">(</span><span class="token string">&quot;/api/tools/sqlmap&quot;</span><span class="token punctuation">,</span> methods<span class="token operator">=</span><span class="token punctuation">[</span><span class="token string">&quot;POST&quot;</span><span class="token punctuation">]</span><span class="token punctuation">)</span></span>
<span class="line"><span class="token keyword">def</span> <span class="token function">sqlmap</span><span class="token punctuation">(</span><span class="token punctuation">)</span><span class="token punctuation">:</span></span>
<span class="line">    <span class="token triple-quoted-string string">&quot;&quot;&quot;Execute sqlmap with the provided parameters.&quot;&quot;&quot;</span></span>
<span class="line">    <span class="token keyword">try</span><span class="token punctuation">:</span></span>
<span class="line">        params <span class="token operator">=</span> request<span class="token punctuation">.</span>json</span>
<span class="line">        url <span class="token operator">=</span> params<span class="token punctuation">.</span>get<span class="token punctuation">(</span><span class="token string">&quot;url&quot;</span><span class="token punctuation">,</span> <span class="token string">&quot;&quot;</span><span class="token punctuation">)</span></span>
<span class="line">        data <span class="token operator">=</span> params<span class="token punctuation">.</span>get<span class="token punctuation">(</span><span class="token string">&quot;data&quot;</span><span class="token punctuation">,</span> <span class="token string">&quot;&quot;</span><span class="token punctuation">)</span></span>
<span class="line">        additional_args <span class="token operator">=</span> params<span class="token punctuation">.</span>get<span class="token punctuation">(</span><span class="token string">&quot;additional_args&quot;</span><span class="token punctuation">,</span> <span class="token string">&quot;&quot;</span><span class="token punctuation">)</span></span>
<span class="line">        </span>
<span class="line">        <span class="token keyword">if</span> <span class="token keyword">not</span> url<span class="token punctuation">:</span></span>
<span class="line">            logger<span class="token punctuation">.</span>warning<span class="token punctuation">(</span><span class="token string">&quot;SQLMap called without URL parameter&quot;</span><span class="token punctuation">)</span></span>
<span class="line">            <span class="token keyword">return</span> jsonify<span class="token punctuation">(</span><span class="token punctuation">{</span></span>
<span class="line">                <span class="token string">&quot;error&quot;</span><span class="token punctuation">:</span> <span class="token string">&quot;URL parameter is required&quot;</span></span>
<span class="line">            <span class="token punctuation">}</span><span class="token punctuation">)</span><span class="token punctuation">,</span> <span class="token number">400</span></span>
<span class="line">        </span>
<span class="line">        command <span class="token operator">=</span> <span class="token string-interpolation"><span class="token string">f&quot;sqlmap -u </span><span class="token interpolation"><span class="token punctuation">{</span>url<span class="token punctuation">}</span></span><span class="token string"> --batch&quot;</span></span></span>
<span class="line">        </span>
<span class="line">        <span class="token keyword">if</span> data<span class="token punctuation">:</span></span>
<span class="line">            command <span class="token operator">+=</span> <span class="token string-interpolation"><span class="token string">f&quot; --data=\\&quot;</span><span class="token interpolation"><span class="token punctuation">{</span>data<span class="token punctuation">}</span></span><span class="token string">\\&quot;&quot;</span></span></span>
<span class="line">        </span>
<span class="line">        <span class="token keyword">if</span> additional_args<span class="token punctuation">:</span></span>
<span class="line">            command <span class="token operator">+=</span> <span class="token string-interpolation"><span class="token string">f&quot; </span><span class="token interpolation"><span class="token punctuation">{</span>additional_args<span class="token punctuation">}</span></span><span class="token string">&quot;</span></span></span>
<span class="line">        </span>
<span class="line">        <span class="token comment"># SQLMap definitely needs interactive mode</span></span>
<span class="line">        result <span class="token operator">=</span> execute_command<span class="token punctuation">(</span>command<span class="token punctuation">,</span> interactive<span class="token operator">=</span><span class="token boolean">True</span><span class="token punctuation">)</span></span>
<span class="line">        <span class="token keyword">return</span> jsonify<span class="token punctuation">(</span>result<span class="token punctuation">)</span></span>
<span class="line">    <span class="token keyword">except</span> Exception <span class="token keyword">as</span> e<span class="token punctuation">:</span></span>
<span class="line">        logger<span class="token punctuation">.</span>error<span class="token punctuation">(</span><span class="token string-interpolation"><span class="token string">f&quot;Error in sqlmap endpoint: </span><span class="token interpolation"><span class="token punctuation">{</span><span class="token builtin">str</span><span class="token punctuation">(</span>e<span class="token punctuation">)</span><span class="token punctuation">}</span></span><span class="token string">&quot;</span></span><span class="token punctuation">)</span></span>
<span class="line">        logger<span class="token punctuation">.</span>error<span class="token punctuation">(</span>traceback<span class="token punctuation">.</span>format_exc<span class="token punctuation">(</span><span class="token punctuation">)</span><span class="token punctuation">)</span></span>
<span class="line">        <span class="token keyword">return</span> jsonify<span class="token punctuation">(</span><span class="token punctuation">{</span></span>
<span class="line">            <span class="token string">&quot;error&quot;</span><span class="token punctuation">:</span> <span class="token string-interpolation"><span class="token string">f&quot;Server error: </span><span class="token interpolation"><span class="token punctuation">{</span><span class="token builtin">str</span><span class="token punctuation">(</span>e<span class="token punctuation">)</span><span class="token punctuation">}</span></span><span class="token string">&quot;</span></span></span>
<span class="line">        <span class="token punctuation">}</span><span class="token punctuation">)</span><span class="token punctuation">,</span> <span class="token number">500</span></span>
<span class="line"></span>
<span class="line"><span class="token decorator annotation punctuation">@app<span class="token punctuation">.</span>route</span><span class="token punctuation">(</span><span class="token string">&quot;/api/tools/metasploit&quot;</span><span class="token punctuation">,</span> methods<span class="token operator">=</span><span class="token punctuation">[</span><span class="token string">&quot;POST&quot;</span><span class="token punctuation">]</span><span class="token punctuation">)</span></span>
<span class="line"><span class="token keyword">def</span> <span class="token function">metasploit</span><span class="token punctuation">(</span><span class="token punctuation">)</span><span class="token punctuation">:</span></span>
<span class="line">    <span class="token triple-quoted-string string">&quot;&quot;&quot;Execute metasploit module with the provided parameters.&quot;&quot;&quot;</span></span>
<span class="line">    <span class="token keyword">try</span><span class="token punctuation">:</span></span>
<span class="line">        params <span class="token operator">=</span> request<span class="token punctuation">.</span>json</span>
<span class="line">        module <span class="token operator">=</span> params<span class="token punctuation">.</span>get<span class="token punctuation">(</span><span class="token string">&quot;module&quot;</span><span class="token punctuation">,</span> <span class="token string">&quot;&quot;</span><span class="token punctuation">)</span></span>
<span class="line">        options <span class="token operator">=</span> params<span class="token punctuation">.</span>get<span class="token punctuation">(</span><span class="token string">&quot;options&quot;</span><span class="token punctuation">,</span> <span class="token punctuation">{</span><span class="token punctuation">}</span><span class="token punctuation">)</span></span>
<span class="line">        commands <span class="token operator">=</span> params<span class="token punctuation">.</span>get<span class="token punctuation">(</span><span class="token string">&quot;commands&quot;</span><span class="token punctuation">,</span> <span class="token punctuation">[</span><span class="token punctuation">]</span><span class="token punctuation">)</span></span>
<span class="line">        timeout <span class="token operator">=</span> params<span class="token punctuation">.</span>get<span class="token punctuation">(</span><span class="token string">&quot;timeout&quot;</span><span class="token punctuation">,</span> COMMAND_TIMEOUT<span class="token punctuation">)</span></span>
<span class="line">        </span>
<span class="line">        <span class="token keyword">if</span> <span class="token keyword">not</span> module<span class="token punctuation">:</span></span>
<span class="line">            logger<span class="token punctuation">.</span>warning<span class="token punctuation">(</span><span class="token string">&quot;Metasploit called without module parameter&quot;</span><span class="token punctuation">)</span></span>
<span class="line">            <span class="token keyword">return</span> jsonify<span class="token punctuation">(</span><span class="token punctuation">{</span></span>
<span class="line">                <span class="token string">&quot;error&quot;</span><span class="token punctuation">:</span> <span class="token string">&quot;Module parameter is required&quot;</span></span>
<span class="line">            <span class="token punctuation">}</span><span class="token punctuation">)</span><span class="token punctuation">,</span> <span class="token number">400</span></span>
<span class="line">        </span>
<span class="line">        <span class="token comment"># Create a more sophisticated MSF resource script</span></span>
<span class="line">        resource_content <span class="token operator">=</span> <span class="token string-interpolation"><span class="token string">f&quot;use </span><span class="token interpolation"><span class="token punctuation">{</span>module<span class="token punctuation">}</span></span><span class="token string">\\n&quot;</span></span></span>
<span class="line">        </span>
<span class="line">        <span class="token comment"># Set module options</span></span>
<span class="line">        <span class="token keyword">for</span> key<span class="token punctuation">,</span> value <span class="token keyword">in</span> options<span class="token punctuation">.</span>items<span class="token punctuation">(</span><span class="token punctuation">)</span><span class="token punctuation">:</span></span>
<span class="line">            resource_content <span class="token operator">+=</span> <span class="token string-interpolation"><span class="token string">f&quot;set </span><span class="token interpolation"><span class="token punctuation">{</span>key<span class="token punctuation">}</span></span><span class="token string"> </span><span class="token interpolation"><span class="token punctuation">{</span>value<span class="token punctuation">}</span></span><span class="token string">\\n&quot;</span></span></span>
<span class="line">        </span>
<span class="line">        <span class="token comment"># Run the exploit</span></span>
<span class="line">        resource_content <span class="token operator">+=</span> <span class="token string">&quot;exploit -z\\n&quot;</span>  <span class="token comment"># -z means don&#39;t interact with the session</span></span>
<span class="line">        </span>
<span class="line">        <span class="token comment"># Additional post-exploit commands if provided</span></span>
<span class="line">        <span class="token keyword">for</span> cmd <span class="token keyword">in</span> commands<span class="token punctuation">:</span></span>
<span class="line">            resource_content <span class="token operator">+=</span> <span class="token string-interpolation"><span class="token string">f&quot;</span><span class="token interpolation"><span class="token punctuation">{</span>cmd<span class="token punctuation">}</span></span><span class="token string">\\n&quot;</span></span></span>
<span class="line">        </span>
<span class="line">        <span class="token comment"># Handle sessions more gracefully</span></span>
<span class="line">        resource_content <span class="token operator">+=</span> <span class="token string">&quot;sessions -l\\n&quot;</span>  <span class="token comment"># List all sessions</span></span>
<span class="line">        resource_content <span class="token operator">+=</span> <span class="token string">&quot;sleep 3\\n&quot;</span>      <span class="token comment"># Give it time to complete</span></span>
<span class="line">        resource_content <span class="token operator">+=</span> <span class="token string">&quot;sessions -K\\n&quot;</span>  <span class="token comment"># Kill all sessions before exit</span></span>
<span class="line">        resource_content <span class="token operator">+=</span> <span class="token string">&quot;exit\\n&quot;</span>         <span class="token comment"># Exit msfconsole</span></span>
<span class="line">        </span>
<span class="line">        <span class="token comment"># Save resource script to a temporary file with unique name</span></span>
<span class="line">        resource_file <span class="token operator">=</span> <span class="token string-interpolation"><span class="token string">f&quot;/tmp/mcp_msf_resource_</span><span class="token interpolation"><span class="token punctuation">{</span>os<span class="token punctuation">.</span>getpid<span class="token punctuation">(</span><span class="token punctuation">)</span><span class="token punctuation">}</span></span><span class="token string">_</span><span class="token interpolation"><span class="token punctuation">{</span><span class="token builtin">int</span><span class="token punctuation">(</span>time<span class="token punctuation">.</span>time<span class="token punctuation">(</span><span class="token punctuation">)</span><span class="token punctuation">)</span><span class="token punctuation">}</span></span><span class="token string">.rc&quot;</span></span></span>
<span class="line">        <span class="token keyword">with</span> <span class="token builtin">open</span><span class="token punctuation">(</span>resource_file<span class="token punctuation">,</span> <span class="token string">&quot;w&quot;</span><span class="token punctuation">)</span> <span class="token keyword">as</span> f<span class="token punctuation">:</span></span>
<span class="line">            f<span class="token punctuation">.</span>write<span class="token punctuation">(</span>resource_content<span class="token punctuation">)</span></span>
<span class="line">        </span>
<span class="line">        logger<span class="token punctuation">.</span>info<span class="token punctuation">(</span><span class="token string-interpolation"><span class="token string">f&quot;Created Metasploit resource script: </span><span class="token interpolation"><span class="token punctuation">{</span>resource_file<span class="token punctuation">}</span></span><span class="token string">&quot;</span></span><span class="token punctuation">)</span></span>
<span class="line">        logger<span class="token punctuation">.</span>info<span class="token punctuation">(</span><span class="token string-interpolation"><span class="token string">f&quot;Resource script content:\\n</span><span class="token interpolation"><span class="token punctuation">{</span>resource_content<span class="token punctuation">}</span></span><span class="token string">&quot;</span></span><span class="token punctuation">)</span></span>
<span class="line">        </span>
<span class="line">        <span class="token comment"># Use expect script to handle the metasploit console automatically</span></span>
<span class="line">        <span class="token comment"># This creates a command that will automatically handle interactive prompts</span></span>
<span class="line">        expect_script <span class="token operator">=</span> <span class="token string-interpolation"><span class="token string">f&quot;&quot;&quot;</span>
<span class="line">timeout </span><span class="token interpolation"><span class="token punctuation">{</span>timeout<span class="token punctuation">}</span></span><span class="token string"> expect -c &#39;</span>
<span class="line">    set timeout </span><span class="token interpolation"><span class="token punctuation">{</span>timeout<span class="token punctuation">}</span></span><span class="token string"></span>
<span class="line">    spawn msfconsole -q -r </span><span class="token interpolation"><span class="token punctuation">{</span>resource_file<span class="token punctuation">}</span></span><span class="token string"></span>
<span class="line">    expect {{</span>
<span class="line">        &quot;exploit completed&quot; {{</span>
<span class="line">            sleep 5</span>
<span class="line">            send &quot;exit\\r&quot;</span>
<span class="line">            exp_continue</span>
<span class="line">        }}</span>
<span class="line">        &quot;session 1 opened&quot; {{</span>
<span class="line">            sleep 5</span>
<span class="line">            send &quot;\\r&quot;</span>
<span class="line">            exp_continue</span>
<span class="line">        }}</span>
<span class="line">        &quot;command shell session&quot; {{</span>
<span class="line">            sleep 3</span>
<span class="line">            send &quot;exit\\r&quot;</span>
<span class="line">            exp_continue</span>
<span class="line">        }}</span>
<span class="line">        &quot;meterpreter &gt;&quot; {{</span>
<span class="line">            send &quot;exit\\r&quot;</span>
<span class="line">            exp_continue</span>
<span class="line">        }}</span>
<span class="line">        timeout {{</span>
<span class="line">            puts &quot;TIMEOUT OCCURRED&quot;</span>
<span class="line">            exit 1</span>
<span class="line">        }}</span>
<span class="line">        eof {{</span>
<span class="line">            exit 0</span>
<span class="line">        }}</span>
<span class="line">    }}</span>
<span class="line">&#39;</span>
<span class="line">&quot;&quot;&quot;</span></span></span>
<span class="line">        </span>
<span class="line">        <span class="token comment"># Execute the metasploit command with the expect script</span></span>
<span class="line">        command <span class="token operator">=</span> expect_script</span>
<span class="line">        result <span class="token operator">=</span> execute_command<span class="token punctuation">(</span>command<span class="token punctuation">,</span> interactive<span class="token operator">=</span><span class="token boolean">True</span><span class="token punctuation">)</span></span>
<span class="line">        </span>
<span class="line">        <span class="token comment"># Clean up the temporary file</span></span>
<span class="line">        <span class="token keyword">try</span><span class="token punctuation">:</span></span>
<span class="line">            os<span class="token punctuation">.</span>remove<span class="token punctuation">(</span>resource_file<span class="token punctuation">)</span></span>
<span class="line">        <span class="token keyword">except</span> Exception <span class="token keyword">as</span> e<span class="token punctuation">:</span></span>
<span class="line">            logger<span class="token punctuation">.</span>warning<span class="token punctuation">(</span><span class="token string-interpolation"><span class="token string">f&quot;Error removing temporary resource file: </span><span class="token interpolation"><span class="token punctuation">{</span><span class="token builtin">str</span><span class="token punctuation">(</span>e<span class="token punctuation">)</span><span class="token punctuation">}</span></span><span class="token string">&quot;</span></span><span class="token punctuation">)</span></span>
<span class="line">        </span>
<span class="line">        <span class="token keyword">return</span> jsonify<span class="token punctuation">(</span>result<span class="token punctuation">)</span></span>
<span class="line">    <span class="token keyword">except</span> Exception <span class="token keyword">as</span> e<span class="token punctuation">:</span></span>
<span class="line">        logger<span class="token punctuation">.</span>error<span class="token punctuation">(</span><span class="token string-interpolation"><span class="token string">f&quot;Error in metasploit endpoint: </span><span class="token interpolation"><span class="token punctuation">{</span><span class="token builtin">str</span><span class="token punctuation">(</span>e<span class="token punctuation">)</span><span class="token punctuation">}</span></span><span class="token string">&quot;</span></span><span class="token punctuation">)</span></span>
<span class="line">        logger<span class="token punctuation">.</span>error<span class="token punctuation">(</span>traceback<span class="token punctuation">.</span>format_exc<span class="token punctuation">(</span><span class="token punctuation">)</span><span class="token punctuation">)</span></span>
<span class="line">        <span class="token keyword">return</span> jsonify<span class="token punctuation">(</span><span class="token punctuation">{</span></span>
<span class="line">            <span class="token string">&quot;error&quot;</span><span class="token punctuation">:</span> <span class="token string-interpolation"><span class="token string">f&quot;Server error: </span><span class="token interpolation"><span class="token punctuation">{</span><span class="token builtin">str</span><span class="token punctuation">(</span>e<span class="token punctuation">)</span><span class="token punctuation">}</span></span><span class="token string">&quot;</span></span></span>
<span class="line">        <span class="token punctuation">}</span><span class="token punctuation">)</span><span class="token punctuation">,</span> <span class="token number">500</span></span>
<span class="line"></span>
<span class="line"><span class="token decorator annotation punctuation">@app<span class="token punctuation">.</span>route</span><span class="token punctuation">(</span><span class="token string">&quot;/api/tools/hydra&quot;</span><span class="token punctuation">,</span> methods<span class="token operator">=</span><span class="token punctuation">[</span><span class="token string">&quot;POST&quot;</span><span class="token punctuation">]</span><span class="token punctuation">)</span></span>
<span class="line"><span class="token keyword">def</span> <span class="token function">hydra</span><span class="token punctuation">(</span><span class="token punctuation">)</span><span class="token punctuation">:</span></span>
<span class="line">    <span class="token triple-quoted-string string">&quot;&quot;&quot;Execute hydra with the provided parameters.&quot;&quot;&quot;</span></span>
<span class="line">    <span class="token keyword">try</span><span class="token punctuation">:</span></span>
<span class="line">        params <span class="token operator">=</span> request<span class="token punctuation">.</span>json</span>
<span class="line">        target <span class="token operator">=</span> params<span class="token punctuation">.</span>get<span class="token punctuation">(</span><span class="token string">&quot;target&quot;</span><span class="token punctuation">,</span> <span class="token string">&quot;&quot;</span><span class="token punctuation">)</span></span>
<span class="line">        service <span class="token operator">=</span> params<span class="token punctuation">.</span>get<span class="token punctuation">(</span><span class="token string">&quot;service&quot;</span><span class="token punctuation">,</span> <span class="token string">&quot;&quot;</span><span class="token punctuation">)</span></span>
<span class="line">        username <span class="token operator">=</span> params<span class="token punctuation">.</span>get<span class="token punctuation">(</span><span class="token string">&quot;username&quot;</span><span class="token punctuation">,</span> <span class="token string">&quot;&quot;</span><span class="token punctuation">)</span></span>
<span class="line">        username_file <span class="token operator">=</span> params<span class="token punctuation">.</span>get<span class="token punctuation">(</span><span class="token string">&quot;username_file&quot;</span><span class="token punctuation">,</span> <span class="token string">&quot;&quot;</span><span class="token punctuation">)</span></span>
<span class="line">        password <span class="token operator">=</span> params<span class="token punctuation">.</span>get<span class="token punctuation">(</span><span class="token string">&quot;password&quot;</span><span class="token punctuation">,</span> <span class="token string">&quot;&quot;</span><span class="token punctuation">)</span></span>
<span class="line">        password_file <span class="token operator">=</span> params<span class="token punctuation">.</span>get<span class="token punctuation">(</span><span class="token string">&quot;password_file&quot;</span><span class="token punctuation">,</span> <span class="token string">&quot;&quot;</span><span class="token punctuation">)</span></span>
<span class="line">        additional_args <span class="token operator">=</span> params<span class="token punctuation">.</span>get<span class="token punctuation">(</span><span class="token string">&quot;additional_args&quot;</span><span class="token punctuation">,</span> <span class="token string">&quot;&quot;</span><span class="token punctuation">)</span></span>
<span class="line">        </span>
<span class="line">        <span class="token keyword">if</span> <span class="token keyword">not</span> target <span class="token keyword">or</span> <span class="token keyword">not</span> service<span class="token punctuation">:</span></span>
<span class="line">            logger<span class="token punctuation">.</span>warning<span class="token punctuation">(</span><span class="token string">&quot;Hydra called without target or service parameter&quot;</span><span class="token punctuation">)</span></span>
<span class="line">            <span class="token keyword">return</span> jsonify<span class="token punctuation">(</span><span class="token punctuation">{</span></span>
<span class="line">                <span class="token string">&quot;error&quot;</span><span class="token punctuation">:</span> <span class="token string">&quot;Target and service parameters are required&quot;</span></span>
<span class="line">            <span class="token punctuation">}</span><span class="token punctuation">)</span><span class="token punctuation">,</span> <span class="token number">400</span></span>
<span class="line">        </span>
<span class="line">        <span class="token keyword">if</span> <span class="token keyword">not</span> <span class="token punctuation">(</span>username <span class="token keyword">or</span> username_file<span class="token punctuation">)</span> <span class="token keyword">or</span> <span class="token keyword">not</span> <span class="token punctuation">(</span>password <span class="token keyword">or</span> password_file<span class="token punctuation">)</span><span class="token punctuation">:</span></span>
<span class="line">            logger<span class="token punctuation">.</span>warning<span class="token punctuation">(</span><span class="token string">&quot;Hydra called without username/password parameters&quot;</span><span class="token punctuation">)</span></span>
<span class="line">            <span class="token keyword">return</span> jsonify<span class="token punctuation">(</span><span class="token punctuation">{</span></span>
<span class="line">                <span class="token string">&quot;error&quot;</span><span class="token punctuation">:</span> <span class="token string">&quot;Username/username_file and password/password_file are required&quot;</span></span>
<span class="line">            <span class="token punctuation">}</span><span class="token punctuation">)</span><span class="token punctuation">,</span> <span class="token number">400</span></span>
<span class="line">        </span>
<span class="line">        command <span class="token operator">=</span> <span class="token string-interpolation"><span class="token string">f&quot;hydra -t 4&quot;</span></span></span>
<span class="line">        </span>
<span class="line">        <span class="token keyword">if</span> username<span class="token punctuation">:</span></span>
<span class="line">            command <span class="token operator">+=</span> <span class="token string-interpolation"><span class="token string">f&quot; -l </span><span class="token interpolation"><span class="token punctuation">{</span>username<span class="token punctuation">}</span></span><span class="token string">&quot;</span></span></span>
<span class="line">        <span class="token keyword">elif</span> username_file<span class="token punctuation">:</span></span>
<span class="line">            command <span class="token operator">+=</span> <span class="token string-interpolation"><span class="token string">f&quot; -L </span><span class="token interpolation"><span class="token punctuation">{</span>username_file<span class="token punctuation">}</span></span><span class="token string">&quot;</span></span></span>
<span class="line">        </span>
<span class="line">        <span class="token keyword">if</span> password<span class="token punctuation">:</span></span>
<span class="line">            command <span class="token operator">+=</span> <span class="token string-interpolation"><span class="token string">f&quot; -p </span><span class="token interpolation"><span class="token punctuation">{</span>password<span class="token punctuation">}</span></span><span class="token string">&quot;</span></span></span>
<span class="line">        <span class="token keyword">elif</span> password_file<span class="token punctuation">:</span></span>
<span class="line">            command <span class="token operator">+=</span> <span class="token string-interpolation"><span class="token string">f&quot; -P </span><span class="token interpolation"><span class="token punctuation">{</span>password_file<span class="token punctuation">}</span></span><span class="token string">&quot;</span></span></span>
<span class="line">        </span>
<span class="line">        <span class="token keyword">if</span> additional_args<span class="token punctuation">:</span></span>
<span class="line">            command <span class="token operator">+=</span> <span class="token string-interpolation"><span class="token string">f&quot; </span><span class="token interpolation"><span class="token punctuation">{</span>additional_args<span class="token punctuation">}</span></span><span class="token string">&quot;</span></span></span>
<span class="line">        </span>
<span class="line">        command <span class="token operator">+=</span> <span class="token string-interpolation"><span class="token string">f&quot; </span><span class="token interpolation"><span class="token punctuation">{</span>target<span class="token punctuation">}</span></span><span class="token string"> </span><span class="token interpolation"><span class="token punctuation">{</span>service<span class="token punctuation">}</span></span><span class="token string">&quot;</span></span></span>
<span class="line">        </span>
<span class="line">        <span class="token comment"># Hydra might benefit from interactive mode for certain services</span></span>
<span class="line">        result <span class="token operator">=</span> execute_command<span class="token punctuation">(</span>command<span class="token punctuation">,</span> interactive<span class="token operator">=</span><span class="token boolean">True</span><span class="token punctuation">)</span></span>
<span class="line">        <span class="token keyword">return</span> jsonify<span class="token punctuation">(</span>result<span class="token punctuation">)</span></span>
<span class="line">    <span class="token keyword">except</span> Exception <span class="token keyword">as</span> e<span class="token punctuation">:</span></span>
<span class="line">        logger<span class="token punctuation">.</span>error<span class="token punctuation">(</span><span class="token string-interpolation"><span class="token string">f&quot;Error in hydra endpoint: </span><span class="token interpolation"><span class="token punctuation">{</span><span class="token builtin">str</span><span class="token punctuation">(</span>e<span class="token punctuation">)</span><span class="token punctuation">}</span></span><span class="token string">&quot;</span></span><span class="token punctuation">)</span></span>
<span class="line">        logger<span class="token punctuation">.</span>error<span class="token punctuation">(</span>traceback<span class="token punctuation">.</span>format_exc<span class="token punctuation">(</span><span class="token punctuation">)</span><span class="token punctuation">)</span></span>
<span class="line">        <span class="token keyword">return</span> jsonify<span class="token punctuation">(</span><span class="token punctuation">{</span></span>
<span class="line">            <span class="token string">&quot;error&quot;</span><span class="token punctuation">:</span> <span class="token string-interpolation"><span class="token string">f&quot;Server error: </span><span class="token interpolation"><span class="token punctuation">{</span><span class="token builtin">str</span><span class="token punctuation">(</span>e<span class="token punctuation">)</span><span class="token punctuation">}</span></span><span class="token string">&quot;</span></span></span>
<span class="line">        <span class="token punctuation">}</span><span class="token punctuation">)</span><span class="token punctuation">,</span> <span class="token number">500</span></span>
<span class="line"></span>
<span class="line"><span class="token decorator annotation punctuation">@app<span class="token punctuation">.</span>route</span><span class="token punctuation">(</span><span class="token string">&quot;/api/tools/john&quot;</span><span class="token punctuation">,</span> methods<span class="token operator">=</span><span class="token punctuation">[</span><span class="token string">&quot;POST&quot;</span><span class="token punctuation">]</span><span class="token punctuation">)</span></span>
<span class="line"><span class="token keyword">def</span> <span class="token function">john</span><span class="token punctuation">(</span><span class="token punctuation">)</span><span class="token punctuation">:</span></span>
<span class="line">    <span class="token triple-quoted-string string">&quot;&quot;&quot;Execute john with the provided parameters.&quot;&quot;&quot;</span></span>
<span class="line">    <span class="token keyword">try</span><span class="token punctuation">:</span></span>
<span class="line">        params <span class="token operator">=</span> request<span class="token punctuation">.</span>json</span>
<span class="line">        hash_file <span class="token operator">=</span> params<span class="token punctuation">.</span>get<span class="token punctuation">(</span><span class="token string">&quot;hash_file&quot;</span><span class="token punctuation">,</span> <span class="token string">&quot;&quot;</span><span class="token punctuation">)</span></span>
<span class="line">        wordlist <span class="token operator">=</span> params<span class="token punctuation">.</span>get<span class="token punctuation">(</span><span class="token string">&quot;wordlist&quot;</span><span class="token punctuation">,</span> <span class="token string">&quot;/usr/share/wordlists/rockyou.txt&quot;</span><span class="token punctuation">)</span></span>
<span class="line">        format_type <span class="token operator">=</span> params<span class="token punctuation">.</span>get<span class="token punctuation">(</span><span class="token string">&quot;format&quot;</span><span class="token punctuation">,</span> <span class="token string">&quot;&quot;</span><span class="token punctuation">)</span></span>
<span class="line">        additional_args <span class="token operator">=</span> params<span class="token punctuation">.</span>get<span class="token punctuation">(</span><span class="token string">&quot;additional_args&quot;</span><span class="token punctuation">,</span> <span class="token string">&quot;&quot;</span><span class="token punctuation">)</span></span>
<span class="line">        </span>
<span class="line">        <span class="token keyword">if</span> <span class="token keyword">not</span> hash_file<span class="token punctuation">:</span></span>
<span class="line">            logger<span class="token punctuation">.</span>warning<span class="token punctuation">(</span><span class="token string">&quot;John called without hash_file parameter&quot;</span><span class="token punctuation">)</span></span>
<span class="line">            <span class="token keyword">return</span> jsonify<span class="token punctuation">(</span><span class="token punctuation">{</span></span>
<span class="line">                <span class="token string">&quot;error&quot;</span><span class="token punctuation">:</span> <span class="token string">&quot;Hash file parameter is required&quot;</span></span>
<span class="line">            <span class="token punctuation">}</span><span class="token punctuation">)</span><span class="token punctuation">,</span> <span class="token number">400</span></span>
<span class="line">        </span>
<span class="line">        command <span class="token operator">=</span> <span class="token string-interpolation"><span class="token string">f&quot;john&quot;</span></span></span>
<span class="line">        </span>
<span class="line">        <span class="token keyword">if</span> format_type<span class="token punctuation">:</span></span>
<span class="line">            command <span class="token operator">+=</span> <span class="token string-interpolation"><span class="token string">f&quot; --format=</span><span class="token interpolation"><span class="token punctuation">{</span>format_type<span class="token punctuation">}</span></span><span class="token string">&quot;</span></span></span>
<span class="line">        </span>
<span class="line">        <span class="token keyword">if</span> wordlist<span class="token punctuation">:</span></span>
<span class="line">            command <span class="token operator">+=</span> <span class="token string-interpolation"><span class="token string">f&quot; --wordlist=</span><span class="token interpolation"><span class="token punctuation">{</span>wordlist<span class="token punctuation">}</span></span><span class="token string">&quot;</span></span></span>
<span class="line">        </span>
<span class="line">        <span class="token keyword">if</span> additional_args<span class="token punctuation">:</span></span>
<span class="line">            command <span class="token operator">+=</span> <span class="token string-interpolation"><span class="token string">f&quot; </span><span class="token interpolation"><span class="token punctuation">{</span>additional_args<span class="token punctuation">}</span></span><span class="token string">&quot;</span></span></span>
<span class="line">        </span>
<span class="line">        command <span class="token operator">+=</span> <span class="token string-interpolation"><span class="token string">f&quot; </span><span class="token interpolation"><span class="token punctuation">{</span>hash_file<span class="token punctuation">}</span></span><span class="token string">&quot;</span></span></span>
<span class="line">        </span>
<span class="line">        result <span class="token operator">=</span> execute_command<span class="token punctuation">(</span>command<span class="token punctuation">)</span></span>
<span class="line">        <span class="token keyword">return</span> jsonify<span class="token punctuation">(</span>result<span class="token punctuation">)</span></span>
<span class="line">    <span class="token keyword">except</span> Exception <span class="token keyword">as</span> e<span class="token punctuation">:</span></span>
<span class="line">        logger<span class="token punctuation">.</span>error<span class="token punctuation">(</span><span class="token string-interpolation"><span class="token string">f&quot;Error in john endpoint: </span><span class="token interpolation"><span class="token punctuation">{</span><span class="token builtin">str</span><span class="token punctuation">(</span>e<span class="token punctuation">)</span><span class="token punctuation">}</span></span><span class="token string">&quot;</span></span><span class="token punctuation">)</span></span>
<span class="line">        logger<span class="token punctuation">.</span>error<span class="token punctuation">(</span>traceback<span class="token punctuation">.</span>format_exc<span class="token punctuation">(</span><span class="token punctuation">)</span><span class="token punctuation">)</span></span>
<span class="line">        <span class="token keyword">return</span> jsonify<span class="token punctuation">(</span><span class="token punctuation">{</span></span>
<span class="line">            <span class="token string">&quot;error&quot;</span><span class="token punctuation">:</span> <span class="token string-interpolation"><span class="token string">f&quot;Server error: </span><span class="token interpolation"><span class="token punctuation">{</span><span class="token builtin">str</span><span class="token punctuation">(</span>e<span class="token punctuation">)</span><span class="token punctuation">}</span></span><span class="token string">&quot;</span></span></span>
<span class="line">        <span class="token punctuation">}</span><span class="token punctuation">)</span><span class="token punctuation">,</span> <span class="token number">500</span></span>
<span class="line"></span>
<span class="line"><span class="token decorator annotation punctuation">@app<span class="token punctuation">.</span>route</span><span class="token punctuation">(</span><span class="token string">&quot;/api/tools/wpscan&quot;</span><span class="token punctuation">,</span> methods<span class="token operator">=</span><span class="token punctuation">[</span><span class="token string">&quot;POST&quot;</span><span class="token punctuation">]</span><span class="token punctuation">)</span></span>
<span class="line"><span class="token keyword">def</span> <span class="token function">wpscan</span><span class="token punctuation">(</span><span class="token punctuation">)</span><span class="token punctuation">:</span></span>
<span class="line">    <span class="token triple-quoted-string string">&quot;&quot;&quot;Execute wpscan with the provided parameters.&quot;&quot;&quot;</span></span>
<span class="line">    <span class="token keyword">try</span><span class="token punctuation">:</span></span>
<span class="line">        params <span class="token operator">=</span> request<span class="token punctuation">.</span>json</span>
<span class="line">        url <span class="token operator">=</span> params<span class="token punctuation">.</span>get<span class="token punctuation">(</span><span class="token string">&quot;url&quot;</span><span class="token punctuation">,</span> <span class="token string">&quot;&quot;</span><span class="token punctuation">)</span></span>
<span class="line">        additional_args <span class="token operator">=</span> params<span class="token punctuation">.</span>get<span class="token punctuation">(</span><span class="token string">&quot;additional_args&quot;</span><span class="token punctuation">,</span> <span class="token string">&quot;&quot;</span><span class="token punctuation">)</span></span>
<span class="line">        </span>
<span class="line">        <span class="token keyword">if</span> <span class="token keyword">not</span> url<span class="token punctuation">:</span></span>
<span class="line">            logger<span class="token punctuation">.</span>warning<span class="token punctuation">(</span><span class="token string">&quot;WPScan called without URL parameter&quot;</span><span class="token punctuation">)</span></span>
<span class="line">            <span class="token keyword">return</span> jsonify<span class="token punctuation">(</span><span class="token punctuation">{</span></span>
<span class="line">                <span class="token string">&quot;error&quot;</span><span class="token punctuation">:</span> <span class="token string">&quot;URL parameter is required&quot;</span></span>
<span class="line">            <span class="token punctuation">}</span><span class="token punctuation">)</span><span class="token punctuation">,</span> <span class="token number">400</span></span>
<span class="line">        </span>
<span class="line">        command <span class="token operator">=</span> <span class="token string-interpolation"><span class="token string">f&quot;wpscan --url </span><span class="token interpolation"><span class="token punctuation">{</span>url<span class="token punctuation">}</span></span><span class="token string"> --no-banner&quot;</span></span></span>
<span class="line">        </span>
<span class="line">        <span class="token keyword">if</span> additional_args<span class="token punctuation">:</span></span>
<span class="line">            command <span class="token operator">+=</span> <span class="token string-interpolation"><span class="token string">f&quot; </span><span class="token interpolation"><span class="token punctuation">{</span>additional_args<span class="token punctuation">}</span></span><span class="token string">&quot;</span></span></span>
<span class="line">        </span>
<span class="line">        <span class="token comment"># WPScan needs interactive mode as it displays progress bars</span></span>
<span class="line">        result <span class="token operator">=</span> execute_command<span class="token punctuation">(</span>command<span class="token punctuation">,</span> interactive<span class="token operator">=</span><span class="token boolean">True</span><span class="token punctuation">)</span></span>
<span class="line">        <span class="token keyword">return</span> jsonify<span class="token punctuation">(</span>result<span class="token punctuation">)</span></span>
<span class="line">    <span class="token keyword">except</span> Exception <span class="token keyword">as</span> e<span class="token punctuation">:</span></span>
<span class="line">        logger<span class="token punctuation">.</span>error<span class="token punctuation">(</span><span class="token string-interpolation"><span class="token string">f&quot;Error in wpscan endpoint: </span><span class="token interpolation"><span class="token punctuation">{</span><span class="token builtin">str</span><span class="token punctuation">(</span>e<span class="token punctuation">)</span><span class="token punctuation">}</span></span><span class="token string">&quot;</span></span><span class="token punctuation">)</span></span>
<span class="line">        logger<span class="token punctuation">.</span>error<span class="token punctuation">(</span>traceback<span class="token punctuation">.</span>format_exc<span class="token punctuation">(</span><span class="token punctuation">)</span><span class="token punctuation">)</span></span>
<span class="line">        <span class="token keyword">return</span> jsonify<span class="token punctuation">(</span><span class="token punctuation">{</span></span>
<span class="line">            <span class="token string">&quot;error&quot;</span><span class="token punctuation">:</span> <span class="token string-interpolation"><span class="token string">f&quot;Server error: </span><span class="token interpolation"><span class="token punctuation">{</span><span class="token builtin">str</span><span class="token punctuation">(</span>e<span class="token punctuation">)</span><span class="token punctuation">}</span></span><span class="token string">&quot;</span></span></span>
<span class="line">        <span class="token punctuation">}</span><span class="token punctuation">)</span><span class="token punctuation">,</span> <span class="token number">500</span></span>
<span class="line"></span>
<span class="line"><span class="token decorator annotation punctuation">@app<span class="token punctuation">.</span>route</span><span class="token punctuation">(</span><span class="token string">&quot;/api/tools/enum4linux&quot;</span><span class="token punctuation">,</span> methods<span class="token operator">=</span><span class="token punctuation">[</span><span class="token string">&quot;POST&quot;</span><span class="token punctuation">]</span><span class="token punctuation">)</span></span>
<span class="line"><span class="token keyword">def</span> <span class="token function">enum4linux</span><span class="token punctuation">(</span><span class="token punctuation">)</span><span class="token punctuation">:</span></span>
<span class="line">    <span class="token triple-quoted-string string">&quot;&quot;&quot;Execute enum4linux with the provided parameters.&quot;&quot;&quot;</span></span>
<span class="line">    <span class="token keyword">try</span><span class="token punctuation">:</span></span>
<span class="line">        params <span class="token operator">=</span> request<span class="token punctuation">.</span>json</span>
<span class="line">        target <span class="token operator">=</span> params<span class="token punctuation">.</span>get<span class="token punctuation">(</span><span class="token string">&quot;target&quot;</span><span class="token punctuation">,</span> <span class="token string">&quot;&quot;</span><span class="token punctuation">)</span></span>
<span class="line">        additional_args <span class="token operator">=</span> params<span class="token punctuation">.</span>get<span class="token punctuation">(</span><span class="token string">&quot;additional_args&quot;</span><span class="token punctuation">,</span> <span class="token string">&quot;-a&quot;</span><span class="token punctuation">)</span></span>
<span class="line">        </span>
<span class="line">        <span class="token keyword">if</span> <span class="token keyword">not</span> target<span class="token punctuation">:</span></span>
<span class="line">            logger<span class="token punctuation">.</span>warning<span class="token punctuation">(</span><span class="token string">&quot;Enum4linux called without target parameter&quot;</span><span class="token punctuation">)</span></span>
<span class="line">            <span class="token keyword">return</span> jsonify<span class="token punctuation">(</span><span class="token punctuation">{</span></span>
<span class="line">                <span class="token string">&quot;error&quot;</span><span class="token punctuation">:</span> <span class="token string">&quot;Target parameter is required&quot;</span></span>
<span class="line">            <span class="token punctuation">}</span><span class="token punctuation">)</span><span class="token punctuation">,</span> <span class="token number">400</span></span>
<span class="line">        </span>
<span class="line">        command <span class="token operator">=</span> <span class="token string-interpolation"><span class="token string">f&quot;enum4linux </span><span class="token interpolation"><span class="token punctuation">{</span>additional_args<span class="token punctuation">}</span></span><span class="token string"> </span><span class="token interpolation"><span class="token punctuation">{</span>target<span class="token punctuation">}</span></span><span class="token string">&quot;</span></span></span>
<span class="line">        </span>
<span class="line">        result <span class="token operator">=</span> execute_command<span class="token punctuation">(</span>command<span class="token punctuation">)</span></span>
<span class="line">        <span class="token keyword">return</span> jsonify<span class="token punctuation">(</span>result<span class="token punctuation">)</span></span>
<span class="line">    <span class="token keyword">except</span> Exception <span class="token keyword">as</span> e<span class="token punctuation">:</span></span>
<span class="line">        logger<span class="token punctuation">.</span>error<span class="token punctuation">(</span><span class="token string-interpolation"><span class="token string">f&quot;Error in enum4linux endpoint: </span><span class="token interpolation"><span class="token punctuation">{</span><span class="token builtin">str</span><span class="token punctuation">(</span>e<span class="token punctuation">)</span><span class="token punctuation">}</span></span><span class="token string">&quot;</span></span><span class="token punctuation">)</span></span>
<span class="line">        logger<span class="token punctuation">.</span>error<span class="token punctuation">(</span>traceback<span class="token punctuation">.</span>format_exc<span class="token punctuation">(</span><span class="token punctuation">)</span><span class="token punctuation">)</span></span>
<span class="line">        <span class="token keyword">return</span> jsonify<span class="token punctuation">(</span><span class="token punctuation">{</span></span>
<span class="line">            <span class="token string">&quot;error&quot;</span><span class="token punctuation">:</span> <span class="token string-interpolation"><span class="token string">f&quot;Server error: </span><span class="token interpolation"><span class="token punctuation">{</span><span class="token builtin">str</span><span class="token punctuation">(</span>e<span class="token punctuation">)</span><span class="token punctuation">}</span></span><span class="token string">&quot;</span></span></span>
<span class="line">        <span class="token punctuation">}</span><span class="token punctuation">)</span><span class="token punctuation">,</span> <span class="token number">500</span></span>
<span class="line"></span>
<span class="line"></span>
<span class="line"><span class="token comment"># Health check endpoint</span></span>
<span class="line"><span class="token decorator annotation punctuation">@app<span class="token punctuation">.</span>route</span><span class="token punctuation">(</span><span class="token string">&quot;/health&quot;</span><span class="token punctuation">,</span> methods<span class="token operator">=</span><span class="token punctuation">[</span><span class="token string">&quot;GET&quot;</span><span class="token punctuation">]</span><span class="token punctuation">)</span></span>
<span class="line"><span class="token keyword">def</span> <span class="token function">health_check</span><span class="token punctuation">(</span><span class="token punctuation">)</span><span class="token punctuation">:</span></span>
<span class="line">    <span class="token triple-quoted-string string">&quot;&quot;&quot;Health check endpoint.&quot;&quot;&quot;</span></span>
<span class="line">    <span class="token comment"># Check if essential tools are installed</span></span>
<span class="line">    essential_tools <span class="token operator">=</span> <span class="token punctuation">[</span><span class="token string">&quot;nmap&quot;</span><span class="token punctuation">,</span> <span class="token string">&quot;gobuster&quot;</span><span class="token punctuation">,</span> <span class="token string">&quot;dirb&quot;</span><span class="token punctuation">,</span> <span class="token string">&quot;nikto&quot;</span><span class="token punctuation">]</span></span>
<span class="line">    tools_status <span class="token operator">=</span> <span class="token punctuation">{</span><span class="token punctuation">}</span></span>
<span class="line">    </span>
<span class="line">    <span class="token keyword">for</span> tool <span class="token keyword">in</span> essential_tools<span class="token punctuation">:</span></span>
<span class="line">        <span class="token keyword">try</span><span class="token punctuation">:</span></span>
<span class="line">            result <span class="token operator">=</span> execute_command<span class="token punctuation">(</span><span class="token string-interpolation"><span class="token string">f&quot;which </span><span class="token interpolation"><span class="token punctuation">{</span>tool<span class="token punctuation">}</span></span><span class="token string">&quot;</span></span><span class="token punctuation">)</span></span>
<span class="line">            tools_status<span class="token punctuation">[</span>tool<span class="token punctuation">]</span> <span class="token operator">=</span> result<span class="token punctuation">[</span><span class="token string">&quot;success&quot;</span><span class="token punctuation">]</span></span>
<span class="line">        <span class="token keyword">except</span><span class="token punctuation">:</span></span>
<span class="line">            tools_status<span class="token punctuation">[</span>tool<span class="token punctuation">]</span> <span class="token operator">=</span> <span class="token boolean">False</span></span>
<span class="line">    </span>
<span class="line">    all_essential_tools_available <span class="token operator">=</span> <span class="token builtin">all</span><span class="token punctuation">(</span>tools_status<span class="token punctuation">.</span>values<span class="token punctuation">(</span><span class="token punctuation">)</span><span class="token punctuation">)</span></span>
<span class="line">    </span>
<span class="line">    <span class="token keyword">return</span> jsonify<span class="token punctuation">(</span><span class="token punctuation">{</span></span>
<span class="line">        <span class="token string">&quot;status&quot;</span><span class="token punctuation">:</span> <span class="token string">&quot;healthy&quot;</span><span class="token punctuation">,</span></span>
<span class="line">        <span class="token string">&quot;message&quot;</span><span class="token punctuation">:</span> <span class="token string">&quot;Kali Linux Tools API Server is running&quot;</span><span class="token punctuation">,</span></span>
<span class="line">        <span class="token string">&quot;tools_status&quot;</span><span class="token punctuation">:</span> tools_status<span class="token punctuation">,</span></span>
<span class="line">        <span class="token string">&quot;all_essential_tools_available&quot;</span><span class="token punctuation">:</span> all_essential_tools_available</span>
<span class="line">    <span class="token punctuation">}</span><span class="token punctuation">)</span></span>
<span class="line"></span>
<span class="line"><span class="token keyword">def</span> <span class="token function">parse_args</span><span class="token punctuation">(</span><span class="token punctuation">)</span><span class="token punctuation">:</span></span>
<span class="line">    <span class="token triple-quoted-string string">&quot;&quot;&quot;Parse command line arguments.&quot;&quot;&quot;</span></span>
<span class="line">    parser <span class="token operator">=</span> argparse<span class="token punctuation">.</span>ArgumentParser<span class="token punctuation">(</span>description<span class="token operator">=</span><span class="token string">&quot;Run the Kali Linux API Server&quot;</span><span class="token punctuation">)</span></span>
<span class="line">    parser<span class="token punctuation">.</span>add_argument<span class="token punctuation">(</span><span class="token string">&quot;--debug&quot;</span><span class="token punctuation">,</span> action<span class="token operator">=</span><span class="token string">&quot;store_true&quot;</span><span class="token punctuation">,</span> <span class="token builtin">help</span><span class="token operator">=</span><span class="token string">&quot;Enable debug mode&quot;</span><span class="token punctuation">)</span></span>
<span class="line">    parser<span class="token punctuation">.</span>add_argument<span class="token punctuation">(</span><span class="token string">&quot;--port&quot;</span><span class="token punctuation">,</span> <span class="token builtin">type</span><span class="token operator">=</span><span class="token builtin">int</span><span class="token punctuation">,</span> default<span class="token operator">=</span>API_PORT<span class="token punctuation">,</span> <span class="token builtin">help</span><span class="token operator">=</span><span class="token string-interpolation"><span class="token string">f&quot;Port for the API server (default: </span><span class="token interpolation"><span class="token punctuation">{</span>API_PORT<span class="token punctuation">}</span></span><span class="token string">)&quot;</span></span><span class="token punctuation">)</span></span>
<span class="line">    parser<span class="token punctuation">.</span>add_argument<span class="token punctuation">(</span><span class="token string">&quot;--timeout&quot;</span><span class="token punctuation">,</span> <span class="token builtin">type</span><span class="token operator">=</span><span class="token builtin">int</span><span class="token punctuation">,</span> default<span class="token operator">=</span>COMMAND_TIMEOUT<span class="token punctuation">,</span> </span>
<span class="line">                       <span class="token builtin">help</span><span class="token operator">=</span><span class="token string-interpolation"><span class="token string">f&quot;Default command timeout in seconds (default: </span><span class="token interpolation"><span class="token punctuation">{</span>COMMAND_TIMEOUT<span class="token punctuation">}</span></span><span class="token string">)&quot;</span></span><span class="token punctuation">)</span></span>
<span class="line">    <span class="token keyword">return</span> parser<span class="token punctuation">.</span>parse_args<span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line"></span>
<span class="line"><span class="token keyword">if</span> __name__ <span class="token operator">==</span> <span class="token string">&quot;__main__&quot;</span><span class="token punctuation">:</span></span>
<span class="line">    args <span class="token operator">=</span> parse_args<span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line">    </span>
<span class="line">    <span class="token comment"># Set configuration from command line arguments</span></span>
<span class="line">    <span class="token keyword">if</span> args<span class="token punctuation">.</span>debug<span class="token punctuation">:</span></span>
<span class="line">        DEBUG_MODE <span class="token operator">=</span> <span class="token boolean">True</span></span>
<span class="line">        os<span class="token punctuation">.</span>environ<span class="token punctuation">[</span><span class="token string">&quot;DEBUG_MODE&quot;</span><span class="token punctuation">]</span> <span class="token operator">=</span> <span class="token string">&quot;1&quot;</span></span>
<span class="line">        logger<span class="token punctuation">.</span>setLevel<span class="token punctuation">(</span>logging<span class="token punctuation">.</span>DEBUG<span class="token punctuation">)</span></span>
<span class="line">    </span>
<span class="line">    <span class="token keyword">if</span> args<span class="token punctuation">.</span>port <span class="token operator">!=</span> API_PORT<span class="token punctuation">:</span></span>
<span class="line">        API_PORT <span class="token operator">=</span> args<span class="token punctuation">.</span>port</span>
<span class="line">    </span>
<span class="line">    <span class="token comment"># Update default timeout if specified</span></span>
<span class="line">    <span class="token keyword">if</span> args<span class="token punctuation">.</span>timeout <span class="token operator">!=</span> COMMAND_TIMEOUT<span class="token punctuation">:</span></span>
<span class="line">        COMMAND_TIMEOUT <span class="token operator">=</span> args<span class="token punctuation">.</span>timeout</span>
<span class="line">        logger<span class="token punctuation">.</span>info<span class="token punctuation">(</span><span class="token string-interpolation"><span class="token string">f&quot;Command timeout set to </span><span class="token interpolation"><span class="token punctuation">{</span>COMMAND_TIMEOUT<span class="token punctuation">}</span></span><span class="token string"> seconds&quot;</span></span><span class="token punctuation">)</span></span>
<span class="line">    </span>
<span class="line">    <span class="token comment"># Check for essential dependencies</span></span>
<span class="line">    <span class="token keyword">try</span><span class="token punctuation">:</span></span>
<span class="line">        dependencies <span class="token operator">=</span> <span class="token punctuation">[</span><span class="token string">&quot;script&quot;</span><span class="token punctuation">,</span> <span class="token string">&quot;expect&quot;</span><span class="token punctuation">]</span></span>
<span class="line">        <span class="token keyword">for</span> dep <span class="token keyword">in</span> dependencies<span class="token punctuation">:</span></span>
<span class="line">            check <span class="token operator">=</span> subprocess<span class="token punctuation">.</span>run<span class="token punctuation">(</span><span class="token punctuation">[</span><span class="token string">&quot;which&quot;</span><span class="token punctuation">,</span> dep<span class="token punctuation">]</span><span class="token punctuation">,</span> stdout<span class="token operator">=</span>subprocess<span class="token punctuation">.</span>PIPE<span class="token punctuation">,</span> stderr<span class="token operator">=</span>subprocess<span class="token punctuation">.</span>PIPE<span class="token punctuation">)</span></span>
<span class="line">            <span class="token keyword">if</span> check<span class="token punctuation">.</span>returncode <span class="token operator">!=</span> <span class="token number">0</span><span class="token punctuation">:</span></span>
<span class="line">                logger<span class="token punctuation">.</span>warning<span class="token punctuation">(</span><span class="token string-interpolation"><span class="token string">f&quot;&#39;</span><span class="token interpolation"><span class="token punctuation">{</span>dep<span class="token punctuation">}</span></span><span class="token string">&#39; command not found, installing required dependencies...&quot;</span></span><span class="token punctuation">)</span></span>
<span class="line">                install <span class="token operator">=</span> subprocess<span class="token punctuation">.</span>run<span class="token punctuation">(</span><span class="token punctuation">[</span><span class="token string">&quot;apt-get&quot;</span><span class="token punctuation">,</span> <span class="token string">&quot;update&quot;</span><span class="token punctuation">]</span><span class="token punctuation">,</span> stdout<span class="token operator">=</span>subprocess<span class="token punctuation">.</span>PIPE<span class="token punctuation">,</span> stderr<span class="token operator">=</span>subprocess<span class="token punctuation">.</span>PIPE<span class="token punctuation">)</span></span>
<span class="line">                install <span class="token operator">=</span> subprocess<span class="token punctuation">.</span>run<span class="token punctuation">(</span><span class="token punctuation">[</span><span class="token string">&quot;apt-get&quot;</span><span class="token punctuation">,</span> <span class="token string">&quot;install&quot;</span><span class="token punctuation">,</span> <span class="token string">&quot;-y&quot;</span><span class="token punctuation">,</span> <span class="token string">&quot;expect&quot;</span><span class="token punctuation">,</span> <span class="token string">&quot;bsdutils&quot;</span><span class="token punctuation">]</span><span class="token punctuation">,</span> </span>
<span class="line">                                        stdout<span class="token operator">=</span>subprocess<span class="token punctuation">.</span>PIPE<span class="token punctuation">,</span> stderr<span class="token operator">=</span>subprocess<span class="token punctuation">.</span>PIPE<span class="token punctuation">)</span></span>
<span class="line">                <span class="token keyword">if</span> install<span class="token punctuation">.</span>returncode <span class="token operator">!=</span> <span class="token number">0</span><span class="token punctuation">:</span></span>
<span class="line">                    logger<span class="token punctuation">.</span>error<span class="token punctuation">(</span><span class="token string-interpolation"><span class="token string">f&quot;Failed to install required dependencies. Some features may not work properly.&quot;</span></span><span class="token punctuation">)</span></span>
<span class="line">                <span class="token keyword">break</span></span>
<span class="line">    <span class="token keyword">except</span> Exception <span class="token keyword">as</span> e<span class="token punctuation">:</span></span>
<span class="line">        logger<span class="token punctuation">.</span>error<span class="token punctuation">(</span><span class="token string-interpolation"><span class="token string">f&quot;Error checking dependencies: </span><span class="token interpolation"><span class="token punctuation">{</span><span class="token builtin">str</span><span class="token punctuation">(</span>e<span class="token punctuation">)</span><span class="token punctuation">}</span></span><span class="token string">&quot;</span></span><span class="token punctuation">)</span></span>
<span class="line">    </span>
<span class="line">    logger<span class="token punctuation">.</span>info<span class="token punctuation">(</span><span class="token string-interpolation"><span class="token string">f&quot;Starting Kali Linux Tools API Server on port </span><span class="token interpolation"><span class="token punctuation">{</span>API_PORT<span class="token punctuation">}</span></span><span class="token string">&quot;</span></span><span class="token punctuation">)</span></span>
<span class="line">    app<span class="token punctuation">.</span>run<span class="token punctuation">(</span>host<span class="token operator">=</span><span class="token string">&quot;0.0.0.0&quot;</span><span class="token punctuation">,</span> port<span class="token operator">=</span>API_PORT<span class="token punctuation">,</span> debug<span class="token operator">=</span>DEBUG_MODE<span class="token punctuation">)</span></span>
<span class="line"></span>
<span class="line"></span>
<span class="line"></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="_5-mcp-server-py完整代码" tabindex="-1"><a class="header-anchor" href="#_5-mcp-server-py完整代码"><span>5. mcp_server.py完整代码</span></a></h2><div class="language-python line-numbers-mode" data-highlighter="prismjs" data-ext="py"><pre><code class="language-python"><span class="line"><span class="token comment">#!/usr/bin/env python3</span></span>
<span class="line"></span>
<span class="line"><span class="token comment"># This script connect the MCP AI agent to Kali Linux terminal and API Server.</span></span>
<span class="line"></span>
<span class="line"><span class="token comment"># some of the code here was inspired from https://github.com/whit3rabbit0/project_astro , be sure to check them out</span></span>
<span class="line"></span>
<span class="line"><span class="token keyword">import</span> sys</span>
<span class="line"><span class="token keyword">import</span> os</span>
<span class="line"><span class="token keyword">import</span> argparse</span>
<span class="line"><span class="token keyword">import</span> logging</span>
<span class="line"><span class="token keyword">from</span> typing <span class="token keyword">import</span> Dict<span class="token punctuation">,</span> Any<span class="token punctuation">,</span> Optional<span class="token punctuation">,</span> List<span class="token punctuation">,</span> Union</span>
<span class="line"><span class="token keyword">import</span> requests</span>
<span class="line"></span>
<span class="line"><span class="token keyword">from</span> fastmcp <span class="token keyword">import</span> FastMCP</span>
<span class="line"></span>
<span class="line"><span class="token comment"># Configure logging</span></span>
<span class="line">logging<span class="token punctuation">.</span>basicConfig<span class="token punctuation">(</span></span>
<span class="line">    level<span class="token operator">=</span>logging<span class="token punctuation">.</span>INFO<span class="token punctuation">,</span></span>
<span class="line">    <span class="token builtin">format</span><span class="token operator">=</span><span class="token string">&quot;%(asctime)s [%(levelname)s] %(message)s&quot;</span><span class="token punctuation">,</span></span>
<span class="line">    handlers<span class="token operator">=</span><span class="token punctuation">[</span></span>
<span class="line">        logging<span class="token punctuation">.</span>StreamHandler<span class="token punctuation">(</span>sys<span class="token punctuation">.</span>stderr<span class="token punctuation">)</span></span>
<span class="line">    <span class="token punctuation">]</span></span>
<span class="line"><span class="token punctuation">)</span></span>
<span class="line">logger <span class="token operator">=</span> logging<span class="token punctuation">.</span>getLogger<span class="token punctuation">(</span>__name__<span class="token punctuation">)</span></span>
<span class="line"></span>
<span class="line"><span class="token comment"># Default configuration</span></span>
<span class="line">DEFAULT_KALI_SERVER <span class="token operator">=</span> <span class="token string">&quot;http://192.168.0.112:5000&quot;</span> <span class="token comment"># change to your linux IP</span></span>
<span class="line">DEFAULT_REQUEST_TIMEOUT <span class="token operator">=</span> <span class="token number">300</span>  <span class="token comment"># 5 minutes default timeout for API requests</span></span>
<span class="line"></span>
<span class="line"><span class="token keyword">class</span> <span class="token class-name">KaliToolsClient</span><span class="token punctuation">:</span></span>
<span class="line">    <span class="token triple-quoted-string string">&quot;&quot;&quot;Client for communicating with the Kali Linux Tools API Server&quot;&quot;&quot;</span></span>
<span class="line">    </span>
<span class="line">    <span class="token keyword">def</span> <span class="token function">__init__</span><span class="token punctuation">(</span>self<span class="token punctuation">,</span> server_url<span class="token punctuation">:</span> <span class="token builtin">str</span><span class="token punctuation">,</span> timeout<span class="token punctuation">:</span> <span class="token builtin">int</span> <span class="token operator">=</span> DEFAULT_REQUEST_TIMEOUT<span class="token punctuation">)</span><span class="token punctuation">:</span></span>
<span class="line">        <span class="token triple-quoted-string string">&quot;&quot;&quot;</span>
<span class="line">        Initialize the Kali Tools Client</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            server_url: URL of the Kali Tools API Server</span>
<span class="line">            timeout: Request timeout in seconds</span>
<span class="line">        &quot;&quot;&quot;</span></span>
<span class="line">        self<span class="token punctuation">.</span>server_url <span class="token operator">=</span> server_url<span class="token punctuation">.</span>rstrip<span class="token punctuation">(</span><span class="token string">&quot;/&quot;</span><span class="token punctuation">)</span></span>
<span class="line">        self<span class="token punctuation">.</span>timeout <span class="token operator">=</span> timeout</span>
<span class="line">        logger<span class="token punctuation">.</span>info<span class="token punctuation">(</span><span class="token string-interpolation"><span class="token string">f&quot;Initialized Kali Tools Client connecting to </span><span class="token interpolation"><span class="token punctuation">{</span>server_url<span class="token punctuation">}</span></span><span class="token string">&quot;</span></span><span class="token punctuation">)</span></span>
<span class="line">        </span>
<span class="line">    <span class="token keyword">def</span> <span class="token function">safe_get</span><span class="token punctuation">(</span>self<span class="token punctuation">,</span> endpoint<span class="token punctuation">:</span> <span class="token builtin">str</span><span class="token punctuation">,</span> params<span class="token punctuation">:</span> Optional<span class="token punctuation">[</span>Dict<span class="token punctuation">[</span><span class="token builtin">str</span><span class="token punctuation">,</span> Any<span class="token punctuation">]</span><span class="token punctuation">]</span> <span class="token operator">=</span> <span class="token boolean">None</span><span class="token punctuation">)</span> <span class="token operator">-</span><span class="token operator">&gt;</span> Dict<span class="token punctuation">[</span><span class="token builtin">str</span><span class="token punctuation">,</span> Any<span class="token punctuation">]</span><span class="token punctuation">:</span></span>
<span class="line">        <span class="token triple-quoted-string string">&quot;&quot;&quot;</span>
<span class="line">        Perform a GET request with optional query parameters.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            endpoint: API endpoint path (without leading slash)</span>
<span class="line">            params: Optional query parameters</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Response data as dictionary</span>
<span class="line">        &quot;&quot;&quot;</span></span>
<span class="line">        <span class="token keyword">if</span> params <span class="token keyword">is</span> <span class="token boolean">None</span><span class="token punctuation">:</span></span>
<span class="line">            params <span class="token operator">=</span> <span class="token punctuation">{</span><span class="token punctuation">}</span></span>
<span class="line"></span>
<span class="line">        url <span class="token operator">=</span> <span class="token string-interpolation"><span class="token string">f&quot;</span><span class="token interpolation"><span class="token punctuation">{</span>self<span class="token punctuation">.</span>server_url<span class="token punctuation">}</span></span><span class="token string">/</span><span class="token interpolation"><span class="token punctuation">{</span>endpoint<span class="token punctuation">}</span></span><span class="token string">&quot;</span></span></span>
<span class="line"></span>
<span class="line">        <span class="token keyword">try</span><span class="token punctuation">:</span></span>
<span class="line">            logger<span class="token punctuation">.</span>debug<span class="token punctuation">(</span><span class="token string-interpolation"><span class="token string">f&quot;GET </span><span class="token interpolation"><span class="token punctuation">{</span>url<span class="token punctuation">}</span></span><span class="token string"> with params: </span><span class="token interpolation"><span class="token punctuation">{</span>params<span class="token punctuation">}</span></span><span class="token string">&quot;</span></span><span class="token punctuation">)</span></span>
<span class="line">            response <span class="token operator">=</span> requests<span class="token punctuation">.</span>get<span class="token punctuation">(</span>url<span class="token punctuation">,</span> params<span class="token operator">=</span>params<span class="token punctuation">,</span> timeout<span class="token operator">=</span>self<span class="token punctuation">.</span>timeout<span class="token punctuation">)</span></span>
<span class="line">            response<span class="token punctuation">.</span>raise_for_status<span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line">            <span class="token keyword">return</span> response<span class="token punctuation">.</span>json<span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line">        <span class="token keyword">except</span> requests<span class="token punctuation">.</span>exceptions<span class="token punctuation">.</span>RequestException <span class="token keyword">as</span> e<span class="token punctuation">:</span></span>
<span class="line">            logger<span class="token punctuation">.</span>error<span class="token punctuation">(</span><span class="token string-interpolation"><span class="token string">f&quot;Request failed: </span><span class="token interpolation"><span class="token punctuation">{</span><span class="token builtin">str</span><span class="token punctuation">(</span>e<span class="token punctuation">)</span><span class="token punctuation">}</span></span><span class="token string">&quot;</span></span><span class="token punctuation">)</span></span>
<span class="line">            <span class="token keyword">return</span> <span class="token punctuation">{</span><span class="token string">&quot;error&quot;</span><span class="token punctuation">:</span> <span class="token string-interpolation"><span class="token string">f&quot;Request failed: </span><span class="token interpolation"><span class="token punctuation">{</span><span class="token builtin">str</span><span class="token punctuation">(</span>e<span class="token punctuation">)</span><span class="token punctuation">}</span></span><span class="token string">&quot;</span></span><span class="token punctuation">,</span> <span class="token string">&quot;success&quot;</span><span class="token punctuation">:</span> <span class="token boolean">False</span><span class="token punctuation">}</span></span>
<span class="line">        <span class="token keyword">except</span> Exception <span class="token keyword">as</span> e<span class="token punctuation">:</span></span>
<span class="line">            logger<span class="token punctuation">.</span>error<span class="token punctuation">(</span><span class="token string-interpolation"><span class="token string">f&quot;Unexpected error: </span><span class="token interpolation"><span class="token punctuation">{</span><span class="token builtin">str</span><span class="token punctuation">(</span>e<span class="token punctuation">)</span><span class="token punctuation">}</span></span><span class="token string">&quot;</span></span><span class="token punctuation">)</span></span>
<span class="line">            <span class="token keyword">return</span> <span class="token punctuation">{</span><span class="token string">&quot;error&quot;</span><span class="token punctuation">:</span> <span class="token string-interpolation"><span class="token string">f&quot;Unexpected error: </span><span class="token interpolation"><span class="token punctuation">{</span><span class="token builtin">str</span><span class="token punctuation">(</span>e<span class="token punctuation">)</span><span class="token punctuation">}</span></span><span class="token string">&quot;</span></span><span class="token punctuation">,</span> <span class="token string">&quot;success&quot;</span><span class="token punctuation">:</span> <span class="token boolean">False</span><span class="token punctuation">}</span></span>
<span class="line"></span>
<span class="line">    <span class="token keyword">def</span> <span class="token function">safe_post</span><span class="token punctuation">(</span>self<span class="token punctuation">,</span> endpoint<span class="token punctuation">:</span> <span class="token builtin">str</span><span class="token punctuation">,</span> json_data<span class="token punctuation">:</span> Dict<span class="token punctuation">[</span><span class="token builtin">str</span><span class="token punctuation">,</span> Any<span class="token punctuation">]</span><span class="token punctuation">)</span> <span class="token operator">-</span><span class="token operator">&gt;</span> Dict<span class="token punctuation">[</span><span class="token builtin">str</span><span class="token punctuation">,</span> Any<span class="token punctuation">]</span><span class="token punctuation">:</span></span>
<span class="line">        <span class="token triple-quoted-string string">&quot;&quot;&quot;</span>
<span class="line">        Perform a POST request with JSON data.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            endpoint: API endpoint path (without leading slash)</span>
<span class="line">            json_data: JSON data to send</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Response data as dictionary</span>
<span class="line">        &quot;&quot;&quot;</span></span>
<span class="line">        url <span class="token operator">=</span> <span class="token string-interpolation"><span class="token string">f&quot;</span><span class="token interpolation"><span class="token punctuation">{</span>self<span class="token punctuation">.</span>server_url<span class="token punctuation">}</span></span><span class="token string">/</span><span class="token interpolation"><span class="token punctuation">{</span>endpoint<span class="token punctuation">}</span></span><span class="token string">&quot;</span></span></span>
<span class="line">        </span>
<span class="line">        <span class="token keyword">try</span><span class="token punctuation">:</span></span>
<span class="line">            logger<span class="token punctuation">.</span>debug<span class="token punctuation">(</span><span class="token string-interpolation"><span class="token string">f&quot;POST </span><span class="token interpolation"><span class="token punctuation">{</span>url<span class="token punctuation">}</span></span><span class="token string"> with data: </span><span class="token interpolation"><span class="token punctuation">{</span>json_data<span class="token punctuation">}</span></span><span class="token string">&quot;</span></span><span class="token punctuation">)</span></span>
<span class="line">            response <span class="token operator">=</span> requests<span class="token punctuation">.</span>post<span class="token punctuation">(</span>url<span class="token punctuation">,</span> json<span class="token operator">=</span>json_data<span class="token punctuation">,</span> timeout<span class="token operator">=</span>self<span class="token punctuation">.</span>timeout<span class="token punctuation">)</span></span>
<span class="line">            response<span class="token punctuation">.</span>raise_for_status<span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line">            <span class="token keyword">return</span> response<span class="token punctuation">.</span>json<span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line">        <span class="token keyword">except</span> requests<span class="token punctuation">.</span>exceptions<span class="token punctuation">.</span>RequestException <span class="token keyword">as</span> e<span class="token punctuation">:</span></span>
<span class="line">            logger<span class="token punctuation">.</span>error<span class="token punctuation">(</span><span class="token string-interpolation"><span class="token string">f&quot;Request failed: </span><span class="token interpolation"><span class="token punctuation">{</span><span class="token builtin">str</span><span class="token punctuation">(</span>e<span class="token punctuation">)</span><span class="token punctuation">}</span></span><span class="token string">&quot;</span></span><span class="token punctuation">)</span></span>
<span class="line">            <span class="token keyword">return</span> <span class="token punctuation">{</span><span class="token string">&quot;error&quot;</span><span class="token punctuation">:</span> <span class="token string-interpolation"><span class="token string">f&quot;Request failed: </span><span class="token interpolation"><span class="token punctuation">{</span><span class="token builtin">str</span><span class="token punctuation">(</span>e<span class="token punctuation">)</span><span class="token punctuation">}</span></span><span class="token string">&quot;</span></span><span class="token punctuation">,</span> <span class="token string">&quot;success&quot;</span><span class="token punctuation">:</span> <span class="token boolean">False</span><span class="token punctuation">}</span></span>
<span class="line">        <span class="token keyword">except</span> Exception <span class="token keyword">as</span> e<span class="token punctuation">:</span></span>
<span class="line">            logger<span class="token punctuation">.</span>error<span class="token punctuation">(</span><span class="token string-interpolation"><span class="token string">f&quot;Unexpected error: </span><span class="token interpolation"><span class="token punctuation">{</span><span class="token builtin">str</span><span class="token punctuation">(</span>e<span class="token punctuation">)</span><span class="token punctuation">}</span></span><span class="token string">&quot;</span></span><span class="token punctuation">)</span></span>
<span class="line">            <span class="token keyword">return</span> <span class="token punctuation">{</span><span class="token string">&quot;error&quot;</span><span class="token punctuation">:</span> <span class="token string-interpolation"><span class="token string">f&quot;Unexpected error: </span><span class="token interpolation"><span class="token punctuation">{</span><span class="token builtin">str</span><span class="token punctuation">(</span>e<span class="token punctuation">)</span><span class="token punctuation">}</span></span><span class="token string">&quot;</span></span><span class="token punctuation">,</span> <span class="token string">&quot;success&quot;</span><span class="token punctuation">:</span> <span class="token boolean">False</span><span class="token punctuation">}</span></span>
<span class="line"></span>
<span class="line">    <span class="token keyword">def</span> <span class="token function">execute_command</span><span class="token punctuation">(</span>self<span class="token punctuation">,</span> command<span class="token punctuation">:</span> <span class="token builtin">str</span><span class="token punctuation">,</span> interactive<span class="token punctuation">:</span> <span class="token builtin">bool</span> <span class="token operator">=</span> <span class="token boolean">False</span><span class="token punctuation">)</span> <span class="token operator">-</span><span class="token operator">&gt;</span> Dict<span class="token punctuation">[</span><span class="token builtin">str</span><span class="token punctuation">,</span> Any<span class="token punctuation">]</span><span class="token punctuation">:</span></span>
<span class="line">        <span class="token triple-quoted-string string">&quot;&quot;&quot;</span>
<span class="line">        Execute a generic command on the Kali server</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            command: Command to execute</span>
<span class="line">            interactive: Whether the command requires interactive mode</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Command execution results</span>
<span class="line">        &quot;&quot;&quot;</span></span>
<span class="line">        <span class="token keyword">return</span> self<span class="token punctuation">.</span>safe_post<span class="token punctuation">(</span><span class="token string">&quot;api/command&quot;</span><span class="token punctuation">,</span> <span class="token punctuation">{</span><span class="token string">&quot;command&quot;</span><span class="token punctuation">:</span> command<span class="token punctuation">,</span> <span class="token string">&quot;interactive&quot;</span><span class="token punctuation">:</span> interactive<span class="token punctuation">}</span><span class="token punctuation">)</span></span>
<span class="line">    </span>
<span class="line">    <span class="token keyword">def</span> <span class="token function">execute_interactive_tool</span><span class="token punctuation">(</span>self<span class="token punctuation">,</span> tool<span class="token punctuation">:</span> <span class="token builtin">str</span><span class="token punctuation">,</span> commands<span class="token punctuation">:</span> List<span class="token punctuation">[</span><span class="token builtin">str</span><span class="token punctuation">]</span> <span class="token operator">=</span> <span class="token boolean">None</span><span class="token punctuation">,</span> timeout<span class="token punctuation">:</span> <span class="token builtin">int</span> <span class="token operator">=</span> <span class="token boolean">None</span><span class="token punctuation">)</span> <span class="token operator">-</span><span class="token operator">&gt;</span> Dict<span class="token punctuation">[</span><span class="token builtin">str</span><span class="token punctuation">,</span> Any<span class="token punctuation">]</span><span class="token punctuation">:</span></span>
<span class="line">        <span class="token triple-quoted-string string">&quot;&quot;&quot;</span>
<span class="line">        Execute an interactive tool with a sequence of commands</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            tool: The tool to execute (e.g., msfconsole, sqlmap)</span>
<span class="line">            commands: List of commands to execute in the interactive session</span>
<span class="line">            timeout: Custom timeout for this interactive session</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Interactive session results</span>
<span class="line">        &quot;&quot;&quot;</span></span>
<span class="line">        data <span class="token operator">=</span> <span class="token punctuation">{</span></span>
<span class="line">            <span class="token string">&quot;command&quot;</span><span class="token punctuation">:</span> tool<span class="token punctuation">,</span></span>
<span class="line">            <span class="token string">&quot;interactive&quot;</span><span class="token punctuation">:</span> <span class="token boolean">True</span></span>
<span class="line">        <span class="token punctuation">}</span></span>
<span class="line">        </span>
<span class="line">        <span class="token keyword">if</span> timeout <span class="token keyword">is</span> <span class="token keyword">not</span> <span class="token boolean">None</span><span class="token punctuation">:</span></span>
<span class="line">            data<span class="token punctuation">[</span><span class="token string">&quot;timeout&quot;</span><span class="token punctuation">]</span> <span class="token operator">=</span> timeout</span>
<span class="line">            </span>
<span class="line">        <span class="token keyword">return</span> self<span class="token punctuation">.</span>safe_post<span class="token punctuation">(</span><span class="token string">&quot;api/command&quot;</span><span class="token punctuation">,</span> data<span class="token punctuation">)</span></span>
<span class="line">    </span>
<span class="line">    <span class="token keyword">def</span> <span class="token function">check_health</span><span class="token punctuation">(</span>self<span class="token punctuation">)</span> <span class="token operator">-</span><span class="token operator">&gt;</span> Dict<span class="token punctuation">[</span><span class="token builtin">str</span><span class="token punctuation">,</span> Any<span class="token punctuation">]</span><span class="token punctuation">:</span></span>
<span class="line">        <span class="token triple-quoted-string string">&quot;&quot;&quot;</span>
<span class="line">        Check the health of the Kali Tools API Server</span>
<span class="line">        </span>
<span class="line">        Returns:</span>
<span class="line">            Health status information</span>
<span class="line">        &quot;&quot;&quot;</span></span>
<span class="line">        <span class="token keyword">return</span> self<span class="token punctuation">.</span>safe_get<span class="token punctuation">(</span><span class="token string">&quot;health&quot;</span><span class="token punctuation">)</span></span>
<span class="line"></span>
<span class="line"><span class="token keyword">def</span> <span class="token function">setup_mcp_server</span><span class="token punctuation">(</span>kali_client<span class="token punctuation">:</span> KaliToolsClient<span class="token punctuation">)</span> <span class="token operator">-</span><span class="token operator">&gt;</span> FastMCP<span class="token punctuation">:</span></span>
<span class="line">    <span class="token triple-quoted-string string">&quot;&quot;&quot;</span>
<span class="line">    Set up the MCP server with all tool functions</span>
<span class="line">    </span>
<span class="line">    Args:</span>
<span class="line">        kali_client: Initialized KaliToolsClient</span>
<span class="line">        </span>
<span class="line">    Returns:</span>
<span class="line">        Configured FastMCP instance</span>
<span class="line">    &quot;&quot;&quot;</span></span>
<span class="line">    mcp <span class="token operator">=</span> FastMCP<span class="token punctuation">(</span><span class="token string">&quot;kali-mcp&quot;</span><span class="token punctuation">)</span></span>
<span class="line">    </span>
<span class="line">    <span class="token decorator annotation punctuation">@mcp<span class="token punctuation">.</span>tool</span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line">    <span class="token keyword">def</span> <span class="token function">nmap_scan</span><span class="token punctuation">(</span>target<span class="token punctuation">:</span> <span class="token builtin">str</span><span class="token punctuation">,</span> scan_type<span class="token punctuation">:</span> <span class="token builtin">str</span> <span class="token operator">=</span> <span class="token string">&quot;-sV&quot;</span><span class="token punctuation">,</span> ports<span class="token punctuation">:</span> <span class="token builtin">str</span> <span class="token operator">=</span> <span class="token string">&quot;&quot;</span><span class="token punctuation">,</span> additional_args<span class="token punctuation">:</span> <span class="token builtin">str</span> <span class="token operator">=</span> <span class="token string">&quot;&quot;</span><span class="token punctuation">)</span> <span class="token operator">-</span><span class="token operator">&gt;</span> Dict<span class="token punctuation">[</span><span class="token builtin">str</span><span class="token punctuation">,</span> Any<span class="token punctuation">]</span><span class="token punctuation">:</span></span>
<span class="line">        <span class="token triple-quoted-string string">&quot;&quot;&quot;</span>
<span class="line">        Execute an Nmap scan against a target.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            target: The IP address or hostname to scan</span>
<span class="line">            scan_type: Scan type (e.g., -sV for version detection)</span>
<span class="line">            ports: Comma-separated list of ports or port ranges</span>
<span class="line">            additional_args: Additional Nmap arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Scan results</span>
<span class="line">        &quot;&quot;&quot;</span></span>
<span class="line">        data <span class="token operator">=</span> <span class="token punctuation">{</span></span>
<span class="line">            <span class="token string">&quot;target&quot;</span><span class="token punctuation">:</span> target<span class="token punctuation">,</span></span>
<span class="line">            <span class="token string">&quot;scan_type&quot;</span><span class="token punctuation">:</span> scan_type<span class="token punctuation">,</span></span>
<span class="line">            <span class="token string">&quot;ports&quot;</span><span class="token punctuation">:</span> ports<span class="token punctuation">,</span></span>
<span class="line">            <span class="token string">&quot;additional_args&quot;</span><span class="token punctuation">:</span> additional_args</span>
<span class="line">        <span class="token punctuation">}</span></span>
<span class="line">        <span class="token keyword">return</span> kali_client<span class="token punctuation">.</span>safe_post<span class="token punctuation">(</span><span class="token string">&quot;api/tools/nmap&quot;</span><span class="token punctuation">,</span> data<span class="token punctuation">)</span></span>
<span class="line"></span>
<span class="line">    <span class="token decorator annotation punctuation">@mcp<span class="token punctuation">.</span>tool</span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line">    <span class="token keyword">def</span> <span class="token function">gobuster_scan</span><span class="token punctuation">(</span>url<span class="token punctuation">:</span> <span class="token builtin">str</span><span class="token punctuation">,</span> mode<span class="token punctuation">:</span> <span class="token builtin">str</span> <span class="token operator">=</span> <span class="token string">&quot;dir&quot;</span><span class="token punctuation">,</span> wordlist<span class="token punctuation">:</span> <span class="token builtin">str</span> <span class="token operator">=</span> <span class="token string">&quot;/usr/share/wordlists/dirb/common.txt&quot;</span><span class="token punctuation">,</span> additional_args<span class="token punctuation">:</span> <span class="token builtin">str</span> <span class="token operator">=</span> <span class="token string">&quot;&quot;</span><span class="token punctuation">)</span> <span class="token operator">-</span><span class="token operator">&gt;</span> Dict<span class="token punctuation">[</span><span class="token builtin">str</span><span class="token punctuation">,</span> Any<span class="token punctuation">]</span><span class="token punctuation">:</span></span>
<span class="line">        <span class="token triple-quoted-string string">&quot;&quot;&quot;</span>
<span class="line">        Execute Gobuster to find directories, DNS subdomains, or virtual hosts.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            url: The target URL</span>
<span class="line">            mode: Scan mode (dir, dns, fuzz, vhost)</span>
<span class="line">            wordlist: Path to wordlist file</span>
<span class="line">            additional_args: Additional Gobuster arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Scan results</span>
<span class="line">        &quot;&quot;&quot;</span></span>
<span class="line">        data <span class="token operator">=</span> <span class="token punctuation">{</span></span>
<span class="line">            <span class="token string">&quot;url&quot;</span><span class="token punctuation">:</span> url<span class="token punctuation">,</span></span>
<span class="line">            <span class="token string">&quot;mode&quot;</span><span class="token punctuation">:</span> mode<span class="token punctuation">,</span></span>
<span class="line">            <span class="token string">&quot;wordlist&quot;</span><span class="token punctuation">:</span> wordlist<span class="token punctuation">,</span></span>
<span class="line">            <span class="token string">&quot;additional_args&quot;</span><span class="token punctuation">:</span> additional_args</span>
<span class="line">        <span class="token punctuation">}</span></span>
<span class="line">        <span class="token keyword">return</span> kali_client<span class="token punctuation">.</span>safe_post<span class="token punctuation">(</span><span class="token string">&quot;api/tools/gobuster&quot;</span><span class="token punctuation">,</span> data<span class="token punctuation">)</span></span>
<span class="line"></span>
<span class="line">    <span class="token decorator annotation punctuation">@mcp<span class="token punctuation">.</span>tool</span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line">    <span class="token keyword">def</span> <span class="token function">dirb_scan</span><span class="token punctuation">(</span>url<span class="token punctuation">:</span> <span class="token builtin">str</span><span class="token punctuation">,</span> wordlist<span class="token punctuation">:</span> <span class="token builtin">str</span> <span class="token operator">=</span> <span class="token string">&quot;/usr/share/wordlists/dirb/common.txt&quot;</span><span class="token punctuation">,</span> additional_args<span class="token punctuation">:</span> <span class="token builtin">str</span> <span class="token operator">=</span> <span class="token string">&quot;&quot;</span><span class="token punctuation">)</span> <span class="token operator">-</span><span class="token operator">&gt;</span> Dict<span class="token punctuation">[</span><span class="token builtin">str</span><span class="token punctuation">,</span> Any<span class="token punctuation">]</span><span class="token punctuation">:</span></span>
<span class="line">        <span class="token triple-quoted-string string">&quot;&quot;&quot;</span>
<span class="line">        Execute Dirb web content scanner.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            url: The target URL</span>
<span class="line">            wordlist: Path to wordlist file</span>
<span class="line">            additional_args: Additional Dirb arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Scan results</span>
<span class="line">        &quot;&quot;&quot;</span></span>
<span class="line">        data <span class="token operator">=</span> <span class="token punctuation">{</span></span>
<span class="line">            <span class="token string">&quot;url&quot;</span><span class="token punctuation">:</span> url<span class="token punctuation">,</span></span>
<span class="line">            <span class="token string">&quot;wordlist&quot;</span><span class="token punctuation">:</span> wordlist<span class="token punctuation">,</span></span>
<span class="line">            <span class="token string">&quot;additional_args&quot;</span><span class="token punctuation">:</span> additional_args</span>
<span class="line">        <span class="token punctuation">}</span></span>
<span class="line">        <span class="token keyword">return</span> kali_client<span class="token punctuation">.</span>safe_post<span class="token punctuation">(</span><span class="token string">&quot;api/tools/dirb&quot;</span><span class="token punctuation">,</span> data<span class="token punctuation">)</span></span>
<span class="line"></span>
<span class="line">    <span class="token decorator annotation punctuation">@mcp<span class="token punctuation">.</span>tool</span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line">    <span class="token keyword">def</span> <span class="token function">nikto_scan</span><span class="token punctuation">(</span>target<span class="token punctuation">:</span> <span class="token builtin">str</span><span class="token punctuation">,</span> additional_args<span class="token punctuation">:</span> <span class="token builtin">str</span> <span class="token operator">=</span> <span class="token string">&quot;&quot;</span><span class="token punctuation">)</span> <span class="token operator">-</span><span class="token operator">&gt;</span> Dict<span class="token punctuation">[</span><span class="token builtin">str</span><span class="token punctuation">,</span> Any<span class="token punctuation">]</span><span class="token punctuation">:</span></span>
<span class="line">        <span class="token triple-quoted-string string">&quot;&quot;&quot;</span>
<span class="line">        Execute Nikto web server scanner.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            target: The target URL or IP</span>
<span class="line">            additional_args: Additional Nikto arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Scan results</span>
<span class="line">        &quot;&quot;&quot;</span></span>
<span class="line">        data <span class="token operator">=</span> <span class="token punctuation">{</span></span>
<span class="line">            <span class="token string">&quot;target&quot;</span><span class="token punctuation">:</span> target<span class="token punctuation">,</span></span>
<span class="line">            <span class="token string">&quot;additional_args&quot;</span><span class="token punctuation">:</span> additional_args</span>
<span class="line">        <span class="token punctuation">}</span></span>
<span class="line">        <span class="token keyword">return</span> kali_client<span class="token punctuation">.</span>safe_post<span class="token punctuation">(</span><span class="token string">&quot;api/tools/nikto&quot;</span><span class="token punctuation">,</span> data<span class="token punctuation">)</span></span>
<span class="line"></span>
<span class="line">    <span class="token decorator annotation punctuation">@mcp<span class="token punctuation">.</span>tool</span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line">    <span class="token keyword">def</span> <span class="token function">sqlmap_scan</span><span class="token punctuation">(</span>url<span class="token punctuation">:</span> <span class="token builtin">str</span><span class="token punctuation">,</span> data<span class="token punctuation">:</span> <span class="token builtin">str</span> <span class="token operator">=</span> <span class="token string">&quot;&quot;</span><span class="token punctuation">,</span> additional_args<span class="token punctuation">:</span> <span class="token builtin">str</span> <span class="token operator">=</span> <span class="token string">&quot;&quot;</span><span class="token punctuation">)</span> <span class="token operator">-</span><span class="token operator">&gt;</span> Dict<span class="token punctuation">[</span><span class="token builtin">str</span><span class="token punctuation">,</span> Any<span class="token punctuation">]</span><span class="token punctuation">:</span></span>
<span class="line">        <span class="token triple-quoted-string string">&quot;&quot;&quot;</span>
<span class="line">        Execute SQLmap SQL injection scanner.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            url: The target URL</span>
<span class="line">            data: POST data string</span>
<span class="line">            additional_args: Additional SQLmap arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Scan results</span>
<span class="line">        &quot;&quot;&quot;</span></span>
<span class="line">        post_data <span class="token operator">=</span> <span class="token punctuation">{</span></span>
<span class="line">            <span class="token string">&quot;url&quot;</span><span class="token punctuation">:</span> url<span class="token punctuation">,</span></span>
<span class="line">            <span class="token string">&quot;data&quot;</span><span class="token punctuation">:</span> data<span class="token punctuation">,</span></span>
<span class="line">            <span class="token string">&quot;additional_args&quot;</span><span class="token punctuation">:</span> additional_args</span>
<span class="line">        <span class="token punctuation">}</span></span>
<span class="line">        <span class="token keyword">return</span> kali_client<span class="token punctuation">.</span>safe_post<span class="token punctuation">(</span><span class="token string">&quot;api/tools/sqlmap&quot;</span><span class="token punctuation">,</span> post_data<span class="token punctuation">)</span></span>
<span class="line"></span>
<span class="line">   </span>
<span class="line">    <span class="token decorator annotation punctuation">@mcp<span class="token punctuation">.</span>tool</span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line">    <span class="token keyword">def</span> <span class="token function">msfconsole_interactive</span><span class="token punctuation">(</span>resource_script<span class="token punctuation">:</span> <span class="token builtin">str</span> <span class="token operator">=</span> <span class="token boolean">None</span><span class="token punctuation">,</span> commands<span class="token punctuation">:</span> List<span class="token punctuation">[</span><span class="token builtin">str</span><span class="token punctuation">]</span> <span class="token operator">=</span> <span class="token boolean">None</span><span class="token punctuation">,</span> timeout<span class="token punctuation">:</span> <span class="token builtin">int</span> <span class="token operator">=</span> <span class="token boolean">None</span><span class="token punctuation">)</span> <span class="token operator">-</span><span class="token operator">&gt;</span> Dict<span class="token punctuation">[</span><span class="token builtin">str</span><span class="token punctuation">,</span> Any<span class="token punctuation">]</span><span class="token punctuation">:</span></span>
<span class="line">        <span class="token triple-quoted-string string">&quot;&quot;&quot;</span>
<span class="line">        Start an interactive Metasploit console session.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            resource_script: Optional path to MSF resource script</span>
<span class="line">            commands: List of commands to execute in MSF console</span>
<span class="line">            timeout: Custom timeout for this MSF console session</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            MSF console session results</span>
<span class="line">        &quot;&quot;&quot;</span></span>
<span class="line">        base_command <span class="token operator">=</span> <span class="token string">&quot;msfconsole -q&quot;</span></span>
<span class="line">        </span>
<span class="line">        <span class="token keyword">if</span> resource_script<span class="token punctuation">:</span></span>
<span class="line">            <span class="token keyword">if</span> <span class="token keyword">not</span> os<span class="token punctuation">.</span>path<span class="token punctuation">.</span>exists<span class="token punctuation">(</span>resource_script<span class="token punctuation">)</span><span class="token punctuation">:</span></span>
<span class="line">                <span class="token keyword">return</span> <span class="token punctuation">{</span></span>
<span class="line">                    <span class="token string">&quot;error&quot;</span><span class="token punctuation">:</span> <span class="token string-interpolation"><span class="token string">f&quot;Resource script file not found: </span><span class="token interpolation"><span class="token punctuation">{</span>resource_script<span class="token punctuation">}</span></span><span class="token string">&quot;</span></span><span class="token punctuation">,</span></span>
<span class="line">                    <span class="token string">&quot;success&quot;</span><span class="token punctuation">:</span> <span class="token boolean">False</span></span>
<span class="line">                <span class="token punctuation">}</span></span>
<span class="line">            base_command <span class="token operator">+=</span> <span class="token string-interpolation"><span class="token string">f&quot; -r </span><span class="token interpolation"><span class="token punctuation">{</span>resource_script<span class="token punctuation">}</span></span><span class="token string">&quot;</span></span></span>
<span class="line">        </span>
<span class="line">        <span class="token comment"># Create a temporary resource script if commands are provided</span></span>
<span class="line">        temp_resource_file <span class="token operator">=</span> <span class="token boolean">None</span></span>
<span class="line">        <span class="token keyword">if</span> commands <span class="token keyword">and</span> <span class="token keyword">not</span> resource_script<span class="token punctuation">:</span></span>
<span class="line">            <span class="token keyword">try</span><span class="token punctuation">:</span></span>
<span class="line">                <span class="token keyword">import</span> tempfile</span>
<span class="line">                temp_resource_file <span class="token operator">=</span> tempfile<span class="token punctuation">.</span>NamedTemporaryFile<span class="token punctuation">(</span>delete<span class="token operator">=</span><span class="token boolean">False</span><span class="token punctuation">,</span> mode<span class="token operator">=</span><span class="token string">&#39;w+&#39;</span><span class="token punctuation">,</span> suffix<span class="token operator">=</span><span class="token string">&#39;.rc&#39;</span><span class="token punctuation">)</span></span>
<span class="line">                <span class="token keyword">for</span> cmd <span class="token keyword">in</span> commands<span class="token punctuation">:</span></span>
<span class="line">                    temp_resource_file<span class="token punctuation">.</span>write<span class="token punctuation">(</span><span class="token string-interpolation"><span class="token string">f&quot;</span><span class="token interpolation"><span class="token punctuation">{</span>cmd<span class="token punctuation">}</span></span><span class="token string">\\n&quot;</span></span><span class="token punctuation">)</span></span>
<span class="line">                temp_resource_file<span class="token punctuation">.</span>close<span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line">                base_command <span class="token operator">+=</span> <span class="token string-interpolation"><span class="token string">f&quot; -r </span><span class="token interpolation"><span class="token punctuation">{</span>temp_resource_file<span class="token punctuation">.</span>name<span class="token punctuation">}</span></span><span class="token string">&quot;</span></span></span>
<span class="line">            <span class="token keyword">except</span> Exception <span class="token keyword">as</span> e<span class="token punctuation">:</span></span>
<span class="line">                logger<span class="token punctuation">.</span>error<span class="token punctuation">(</span><span class="token string-interpolation"><span class="token string">f&quot;Error creating temporary resource file: </span><span class="token interpolation"><span class="token punctuation">{</span><span class="token builtin">str</span><span class="token punctuation">(</span>e<span class="token punctuation">)</span><span class="token punctuation">}</span></span><span class="token string">&quot;</span></span><span class="token punctuation">)</span></span>
<span class="line">                <span class="token keyword">return</span> <span class="token punctuation">{</span></span>
<span class="line">                    <span class="token string">&quot;error&quot;</span><span class="token punctuation">:</span> <span class="token string-interpolation"><span class="token string">f&quot;Failed to create resource script: </span><span class="token interpolation"><span class="token punctuation">{</span><span class="token builtin">str</span><span class="token punctuation">(</span>e<span class="token punctuation">)</span><span class="token punctuation">}</span></span><span class="token string">&quot;</span></span><span class="token punctuation">,</span></span>
<span class="line">                    <span class="token string">&quot;success&quot;</span><span class="token punctuation">:</span> <span class="token boolean">False</span></span>
<span class="line">                <span class="token punctuation">}</span></span>
<span class="line">        </span>
<span class="line">        <span class="token keyword">try</span><span class="token punctuation">:</span></span>
<span class="line">            result <span class="token operator">=</span> kali_client<span class="token punctuation">.</span>execute_command<span class="token punctuation">(</span>base_command<span class="token punctuation">,</span> interactive<span class="token operator">=</span><span class="token boolean">True</span><span class="token punctuation">)</span></span>
<span class="line">            </span>
<span class="line">            <span class="token comment"># Clean up temporary file if created</span></span>
<span class="line">            <span class="token keyword">if</span> temp_resource_file <span class="token keyword">and</span> os<span class="token punctuation">.</span>path<span class="token punctuation">.</span>exists<span class="token punctuation">(</span>temp_resource_file<span class="token punctuation">.</span>name<span class="token punctuation">)</span><span class="token punctuation">:</span></span>
<span class="line">                <span class="token keyword">try</span><span class="token punctuation">:</span></span>
<span class="line">                    os<span class="token punctuation">.</span>unlink<span class="token punctuation">(</span>temp_resource_file<span class="token punctuation">.</span>name<span class="token punctuation">)</span></span>
<span class="line">                <span class="token keyword">except</span><span class="token punctuation">:</span></span>
<span class="line">                    <span class="token keyword">pass</span></span>
<span class="line">                </span>
<span class="line">            <span class="token keyword">return</span> result</span>
<span class="line">        <span class="token keyword">except</span> Exception <span class="token keyword">as</span> e<span class="token punctuation">:</span></span>
<span class="line">            logger<span class="token punctuation">.</span>error<span class="token punctuation">(</span><span class="token string-interpolation"><span class="token string">f&quot;Error in msfconsole interactive: </span><span class="token interpolation"><span class="token punctuation">{</span><span class="token builtin">str</span><span class="token punctuation">(</span>e<span class="token punctuation">)</span><span class="token punctuation">}</span></span><span class="token string">&quot;</span></span><span class="token punctuation">)</span></span>
<span class="line">            </span>
<span class="line">            <span class="token comment"># Clean up on error too</span></span>
<span class="line">            <span class="token keyword">if</span> temp_resource_file <span class="token keyword">and</span> os<span class="token punctuation">.</span>path<span class="token punctuation">.</span>exists<span class="token punctuation">(</span>temp_resource_file<span class="token punctuation">.</span>name<span class="token punctuation">)</span><span class="token punctuation">:</span></span>
<span class="line">                <span class="token keyword">try</span><span class="token punctuation">:</span></span>
<span class="line">                    os<span class="token punctuation">.</span>unlink<span class="token punctuation">(</span>temp_resource_file<span class="token punctuation">.</span>name<span class="token punctuation">)</span></span>
<span class="line">                <span class="token keyword">except</span><span class="token punctuation">:</span></span>
<span class="line">                    <span class="token keyword">pass</span></span>
<span class="line">                </span>
<span class="line">            <span class="token keyword">return</span> <span class="token punctuation">{</span></span>
<span class="line">                <span class="token string">&quot;error&quot;</span><span class="token punctuation">:</span> <span class="token string-interpolation"><span class="token string">f&quot;MSF console execution failed: </span><span class="token interpolation"><span class="token punctuation">{</span><span class="token builtin">str</span><span class="token punctuation">(</span>e<span class="token punctuation">)</span><span class="token punctuation">}</span></span><span class="token string">&quot;</span></span><span class="token punctuation">,</span></span>
<span class="line">                <span class="token string">&quot;success&quot;</span><span class="token punctuation">:</span> <span class="token boolean">False</span></span>
<span class="line">            <span class="token punctuation">}</span></span>
<span class="line"></span>
<span class="line">    <span class="token decorator annotation punctuation">@mcp<span class="token punctuation">.</span>tool</span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line">    <span class="token keyword">def</span> <span class="token function">hydra_attack</span><span class="token punctuation">(</span></span>
<span class="line">        target<span class="token punctuation">:</span> <span class="token builtin">str</span><span class="token punctuation">,</span> </span>
<span class="line">        service<span class="token punctuation">:</span> <span class="token builtin">str</span><span class="token punctuation">,</span> </span>
<span class="line">        username<span class="token punctuation">:</span> <span class="token builtin">str</span> <span class="token operator">=</span> <span class="token string">&quot;&quot;</span><span class="token punctuation">,</span> </span>
<span class="line">        username_file<span class="token punctuation">:</span> <span class="token builtin">str</span> <span class="token operator">=</span> <span class="token string">&quot;&quot;</span><span class="token punctuation">,</span> </span>
<span class="line">        password<span class="token punctuation">:</span> <span class="token builtin">str</span> <span class="token operator">=</span> <span class="token string">&quot;&quot;</span><span class="token punctuation">,</span> </span>
<span class="line">        password_file<span class="token punctuation">:</span> <span class="token builtin">str</span> <span class="token operator">=</span> <span class="token string">&quot;&quot;</span><span class="token punctuation">,</span> </span>
<span class="line">        additional_args<span class="token punctuation">:</span> <span class="token builtin">str</span> <span class="token operator">=</span> <span class="token string">&quot;&quot;</span></span>
<span class="line">    <span class="token punctuation">)</span> <span class="token operator">-</span><span class="token operator">&gt;</span> Dict<span class="token punctuation">[</span><span class="token builtin">str</span><span class="token punctuation">,</span> Any<span class="token punctuation">]</span><span class="token punctuation">:</span></span>
<span class="line">        <span class="token triple-quoted-string string">&quot;&quot;&quot;</span>
<span class="line">        Execute Hydra password cracking tool.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            target: Target IP or hostname</span>
<span class="line">            service: Service to attack (ssh, ftp, http-post-form, etc.)</span>
<span class="line">            username: Single username to try</span>
<span class="line">            username_file: Path to username file</span>
<span class="line">            password: Single password to try</span>
<span class="line">            password_file: Path to password file</span>
<span class="line">            additional_args: Additional Hydra arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Attack results</span>
<span class="line">        &quot;&quot;&quot;</span></span>
<span class="line">        data <span class="token operator">=</span> <span class="token punctuation">{</span></span>
<span class="line">            <span class="token string">&quot;target&quot;</span><span class="token punctuation">:</span> target<span class="token punctuation">,</span></span>
<span class="line">            <span class="token string">&quot;service&quot;</span><span class="token punctuation">:</span> service<span class="token punctuation">,</span></span>
<span class="line">            <span class="token string">&quot;username&quot;</span><span class="token punctuation">:</span> username<span class="token punctuation">,</span></span>
<span class="line">            <span class="token string">&quot;username_file&quot;</span><span class="token punctuation">:</span> username_file<span class="token punctuation">,</span></span>
<span class="line">            <span class="token string">&quot;password&quot;</span><span class="token punctuation">:</span> password<span class="token punctuation">,</span></span>
<span class="line">            <span class="token string">&quot;password_file&quot;</span><span class="token punctuation">:</span> password_file<span class="token punctuation">,</span></span>
<span class="line">            <span class="token string">&quot;additional_args&quot;</span><span class="token punctuation">:</span> additional_args</span>
<span class="line">        <span class="token punctuation">}</span></span>
<span class="line">        <span class="token keyword">return</span> kali_client<span class="token punctuation">.</span>safe_post<span class="token punctuation">(</span><span class="token string">&quot;api/tools/hydra&quot;</span><span class="token punctuation">,</span> data<span class="token punctuation">)</span></span>
<span class="line"></span>
<span class="line">    <span class="token decorator annotation punctuation">@mcp<span class="token punctuation">.</span>tool</span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line">    <span class="token keyword">def</span> <span class="token function">john_crack</span><span class="token punctuation">(</span></span>
<span class="line">        hash_file<span class="token punctuation">:</span> <span class="token builtin">str</span><span class="token punctuation">,</span> </span>
<span class="line">        wordlist<span class="token punctuation">:</span> <span class="token builtin">str</span> <span class="token operator">=</span> <span class="token string">&quot;/usr/share/wordlists/rockyou.txt&quot;</span><span class="token punctuation">,</span> </span>
<span class="line">        format_type<span class="token punctuation">:</span> <span class="token builtin">str</span> <span class="token operator">=</span> <span class="token string">&quot;&quot;</span><span class="token punctuation">,</span> </span>
<span class="line">        additional_args<span class="token punctuation">:</span> <span class="token builtin">str</span> <span class="token operator">=</span> <span class="token string">&quot;&quot;</span></span>
<span class="line">    <span class="token punctuation">)</span> <span class="token operator">-</span><span class="token operator">&gt;</span> Dict<span class="token punctuation">[</span><span class="token builtin">str</span><span class="token punctuation">,</span> Any<span class="token punctuation">]</span><span class="token punctuation">:</span></span>
<span class="line">        <span class="token triple-quoted-string string">&quot;&quot;&quot;</span>
<span class="line">        Execute John the Ripper password cracker.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            hash_file: Path to file containing hashes</span>
<span class="line">            wordlist: Path to wordlist file</span>
<span class="line">            format_type: Hash format type</span>
<span class="line">            additional_args: Additional John arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Cracking results</span>
<span class="line">        &quot;&quot;&quot;</span></span>
<span class="line">        data <span class="token operator">=</span> <span class="token punctuation">{</span></span>
<span class="line">            <span class="token string">&quot;hash_file&quot;</span><span class="token punctuation">:</span> hash_file<span class="token punctuation">,</span></span>
<span class="line">            <span class="token string">&quot;wordlist&quot;</span><span class="token punctuation">:</span> wordlist<span class="token punctuation">,</span></span>
<span class="line">            <span class="token string">&quot;format&quot;</span><span class="token punctuation">:</span> format_type<span class="token punctuation">,</span></span>
<span class="line">            <span class="token string">&quot;additional_args&quot;</span><span class="token punctuation">:</span> additional_args</span>
<span class="line">        <span class="token punctuation">}</span></span>
<span class="line">        <span class="token keyword">return</span> kali_client<span class="token punctuation">.</span>safe_post<span class="token punctuation">(</span><span class="token string">&quot;api/tools/john&quot;</span><span class="token punctuation">,</span> data<span class="token punctuation">)</span></span>
<span class="line"></span>
<span class="line">    <span class="token decorator annotation punctuation">@mcp<span class="token punctuation">.</span>tool</span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line">    <span class="token keyword">def</span> <span class="token function">wpscan_analyze</span><span class="token punctuation">(</span>url<span class="token punctuation">:</span> <span class="token builtin">str</span><span class="token punctuation">,</span> additional_args<span class="token punctuation">:</span> <span class="token builtin">str</span> <span class="token operator">=</span> <span class="token string">&quot;&quot;</span><span class="token punctuation">)</span> <span class="token operator">-</span><span class="token operator">&gt;</span> Dict<span class="token punctuation">[</span><span class="token builtin">str</span><span class="token punctuation">,</span> Any<span class="token punctuation">]</span><span class="token punctuation">:</span></span>
<span class="line">        <span class="token triple-quoted-string string">&quot;&quot;&quot;</span>
<span class="line">        Execute WPScan WordPress vulnerability scanner.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            url: The target WordPress URL</span>
<span class="line">            additional_args: Additional WPScan arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Scan results</span>
<span class="line">        &quot;&quot;&quot;</span></span>
<span class="line">        data <span class="token operator">=</span> <span class="token punctuation">{</span></span>
<span class="line">            <span class="token string">&quot;url&quot;</span><span class="token punctuation">:</span> url<span class="token punctuation">,</span></span>
<span class="line">            <span class="token string">&quot;additional_args&quot;</span><span class="token punctuation">:</span> additional_args</span>
<span class="line">        <span class="token punctuation">}</span></span>
<span class="line">        <span class="token keyword">return</span> kali_client<span class="token punctuation">.</span>safe_post<span class="token punctuation">(</span><span class="token string">&quot;api/tools/wpscan&quot;</span><span class="token punctuation">,</span> data<span class="token punctuation">)</span></span>
<span class="line"></span>
<span class="line">    <span class="token decorator annotation punctuation">@mcp<span class="token punctuation">.</span>tool</span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line">    <span class="token keyword">def</span> <span class="token function">enum4linux_scan</span><span class="token punctuation">(</span>target<span class="token punctuation">:</span> <span class="token builtin">str</span><span class="token punctuation">,</span> additional_args<span class="token punctuation">:</span> <span class="token builtin">str</span> <span class="token operator">=</span> <span class="token string">&quot;-a&quot;</span><span class="token punctuation">)</span> <span class="token operator">-</span><span class="token operator">&gt;</span> Dict<span class="token punctuation">[</span><span class="token builtin">str</span><span class="token punctuation">,</span> Any<span class="token punctuation">]</span><span class="token punctuation">:</span></span>
<span class="line">        <span class="token triple-quoted-string string">&quot;&quot;&quot;</span>
<span class="line">        Execute Enum4linux Windows/Samba enumeration tool.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            target: The target IP or hostname</span>
<span class="line">            additional_args: Additional enum4linux arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Enumeration results</span>
<span class="line">        &quot;&quot;&quot;</span></span>
<span class="line">        data <span class="token operator">=</span> <span class="token punctuation">{</span></span>
<span class="line">            <span class="token string">&quot;target&quot;</span><span class="token punctuation">:</span> target<span class="token punctuation">,</span></span>
<span class="line">            <span class="token string">&quot;additional_args&quot;</span><span class="token punctuation">:</span> additional_args</span>
<span class="line">        <span class="token punctuation">}</span></span>
<span class="line">        <span class="token keyword">return</span> kali_client<span class="token punctuation">.</span>safe_post<span class="token punctuation">(</span><span class="token string">&quot;api/tools/enum4linux&quot;</span><span class="token punctuation">,</span> data<span class="token punctuation">)</span></span>
<span class="line"></span>
<span class="line">    <span class="token decorator annotation punctuation">@mcp<span class="token punctuation">.</span>tool</span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line">    <span class="token keyword">def</span> <span class="token function">server_health</span><span class="token punctuation">(</span><span class="token punctuation">)</span> <span class="token operator">-</span><span class="token operator">&gt;</span> Dict<span class="token punctuation">[</span><span class="token builtin">str</span><span class="token punctuation">,</span> Any<span class="token punctuation">]</span><span class="token punctuation">:</span></span>
<span class="line">        <span class="token triple-quoted-string string">&quot;&quot;&quot;</span>
<span class="line">        Check the health status of the Kali API server.</span>
<span class="line">        </span>
<span class="line">        Returns:</span>
<span class="line">            Server health information</span>
<span class="line">        &quot;&quot;&quot;</span></span>
<span class="line">        <span class="token keyword">return</span> kali_client<span class="token punctuation">.</span>check_health<span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line">    </span>
<span class="line">    <span class="token decorator annotation punctuation">@mcp<span class="token punctuation">.</span>tool</span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line">    <span class="token keyword">def</span> <span class="token function">execute_command</span><span class="token punctuation">(</span>command<span class="token punctuation">:</span> <span class="token builtin">str</span><span class="token punctuation">,</span> interactive<span class="token punctuation">:</span> <span class="token builtin">bool</span> <span class="token operator">=</span> <span class="token boolean">False</span><span class="token punctuation">)</span> <span class="token operator">-</span><span class="token operator">&gt;</span> Dict<span class="token punctuation">[</span><span class="token builtin">str</span><span class="token punctuation">,</span> Any<span class="token punctuation">]</span><span class="token punctuation">:</span></span>
<span class="line">        <span class="token triple-quoted-string string">&quot;&quot;&quot;</span>
<span class="line">        Execute an arbitrary command on the Kali server.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            command: The command to execute</span>
<span class="line">            interactive: Whether the command requires interactive mode</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Command execution results</span>
<span class="line">        &quot;&quot;&quot;</span></span>
<span class="line">        <span class="token keyword">return</span> kali_client<span class="token punctuation">.</span>execute_command<span class="token punctuation">(</span>command<span class="token punctuation">,</span> interactive<span class="token punctuation">)</span></span>
<span class="line">    </span>
<span class="line">    <span class="token decorator annotation punctuation">@mcp<span class="token punctuation">.</span>tool</span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line">    <span class="token keyword">def</span> <span class="token function">run_interactive</span><span class="token punctuation">(</span>tool<span class="token punctuation">:</span> <span class="token builtin">str</span><span class="token punctuation">,</span> commands<span class="token punctuation">:</span> List<span class="token punctuation">[</span><span class="token builtin">str</span><span class="token punctuation">]</span> <span class="token operator">=</span> <span class="token boolean">None</span><span class="token punctuation">,</span> timeout<span class="token punctuation">:</span> <span class="token builtin">int</span> <span class="token operator">=</span> <span class="token boolean">None</span><span class="token punctuation">)</span> <span class="token operator">-</span><span class="token operator">&gt;</span> Dict<span class="token punctuation">[</span><span class="token builtin">str</span><span class="token punctuation">,</span> Any<span class="token punctuation">]</span><span class="token punctuation">:</span></span>
<span class="line">        <span class="token triple-quoted-string string">&quot;&quot;&quot;</span>
<span class="line">        Run a tool in interactive mode.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            tool: The tool to run (e.g., msfconsole, sqlmap, hydra)</span>
<span class="line">            commands: List of commands to send to the interactive session</span>
<span class="line">            timeout: Custom timeout for this interactive session</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Interactive session results</span>
<span class="line">        &quot;&quot;&quot;</span></span>
<span class="line">        <span class="token comment"># Special handling for known interactive tools</span></span>
<span class="line">        <span class="token keyword">if</span> tool<span class="token punctuation">.</span>startswith<span class="token punctuation">(</span><span class="token string">&quot;msfconsole&quot;</span><span class="token punctuation">)</span><span class="token punctuation">:</span></span>
<span class="line">            <span class="token keyword">return</span> msfconsole_interactive<span class="token punctuation">(</span>commands<span class="token operator">=</span>commands<span class="token punctuation">,</span> timeout<span class="token operator">=</span>timeout<span class="token punctuation">)</span></span>
<span class="line">        <span class="token keyword">elif</span> tool<span class="token punctuation">.</span>startswith<span class="token punctuation">(</span><span class="token string">&quot;sqlmap&quot;</span><span class="token punctuation">)</span><span class="token punctuation">:</span></span>
<span class="line">            <span class="token comment"># Add --batch to make it non-interactive but still use the interactive executor</span></span>
<span class="line">            <span class="token keyword">if</span> <span class="token keyword">not</span> <span class="token string">&quot;--batch&quot;</span> <span class="token keyword">in</span> tool<span class="token punctuation">:</span></span>
<span class="line">                tool <span class="token operator">+=</span> <span class="token string">&quot; --batch&quot;</span></span>
<span class="line">        </span>
<span class="line">        <span class="token keyword">return</span> kali_client<span class="token punctuation">.</span>execute_interactive_tool<span class="token punctuation">(</span>tool<span class="token punctuation">,</span> commands<span class="token punctuation">,</span> timeout<span class="token punctuation">)</span></span>
<span class="line">    </span>
<span class="line">    <span class="token decorator annotation punctuation">@mcp<span class="token punctuation">.</span>tool</span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line">    <span class="token keyword">def</span> <span class="token function">sql_interactive</span><span class="token punctuation">(</span>url<span class="token punctuation">:</span> <span class="token builtin">str</span><span class="token punctuation">,</span> data<span class="token punctuation">:</span> <span class="token builtin">str</span> <span class="token operator">=</span> <span class="token string">&quot;&quot;</span><span class="token punctuation">,</span> commands<span class="token punctuation">:</span> List<span class="token punctuation">[</span><span class="token builtin">str</span><span class="token punctuation">]</span> <span class="token operator">=</span> <span class="token boolean">None</span><span class="token punctuation">,</span> timeout<span class="token punctuation">:</span> <span class="token builtin">int</span> <span class="token operator">=</span> <span class="token boolean">None</span><span class="token punctuation">)</span> <span class="token operator">-</span><span class="token operator">&gt;</span> Dict<span class="token punctuation">[</span><span class="token builtin">str</span><span class="token punctuation">,</span> Any<span class="token punctuation">]</span><span class="token punctuation">:</span></span>
<span class="line">        <span class="token triple-quoted-string string">&quot;&quot;&quot;</span>
<span class="line">        Run SQLMap in interactive mode with more options.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            url: Target URL</span>
<span class="line">            data: Optional POST data</span>
<span class="line">            commands: Additional SQLMap commands/options</span>
<span class="line">            timeout: Custom timeout for this session</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            SQLMap session results</span>
<span class="line">        &quot;&quot;&quot;</span></span>
<span class="line">        command <span class="token operator">=</span> <span class="token string-interpolation"><span class="token string">f&quot;sqlmap -u </span><span class="token interpolation"><span class="token punctuation">{</span>url<span class="token punctuation">}</span></span><span class="token string"> --batch&quot;</span></span></span>
<span class="line">        </span>
<span class="line">        <span class="token keyword">if</span> data<span class="token punctuation">:</span></span>
<span class="line">            command <span class="token operator">+=</span> <span class="token string-interpolation"><span class="token string">f&quot; --data=\\&quot;</span><span class="token interpolation"><span class="token punctuation">{</span>data<span class="token punctuation">}</span></span><span class="token string">\\&quot;&quot;</span></span></span>
<span class="line">            </span>
<span class="line">        <span class="token keyword">return</span> kali_client<span class="token punctuation">.</span>execute_command<span class="token punctuation">(</span>command<span class="token punctuation">,</span> interactive<span class="token operator">=</span><span class="token boolean">True</span><span class="token punctuation">)</span></span>
<span class="line">    </span>
<span class="line">    <span class="token decorator annotation punctuation">@mcp<span class="token punctuation">.</span>tool</span><span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line">    <span class="token keyword">def</span> <span class="token function">create_metasploit_resource</span><span class="token punctuation">(</span>commands<span class="token punctuation">:</span> List<span class="token punctuation">[</span><span class="token builtin">str</span><span class="token punctuation">]</span><span class="token punctuation">,</span> output_file<span class="token punctuation">:</span> <span class="token builtin">str</span><span class="token punctuation">)</span> <span class="token operator">-</span><span class="token operator">&gt;</span> Dict<span class="token punctuation">[</span><span class="token builtin">str</span><span class="token punctuation">,</span> Any<span class="token punctuation">]</span><span class="token punctuation">:</span></span>
<span class="line">        <span class="token triple-quoted-string string">&quot;&quot;&quot;</span>
<span class="line">        Create a Metasploit resource script.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            commands: List of MSF commands to include in the script</span>
<span class="line">            output_file: Path to save the resource script</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Result of script creation</span>
<span class="line">        &quot;&quot;&quot;</span></span>
<span class="line">        <span class="token keyword">try</span><span class="token punctuation">:</span></span>
<span class="line">            <span class="token keyword">with</span> <span class="token builtin">open</span><span class="token punctuation">(</span>output_file<span class="token punctuation">,</span> <span class="token string">&#39;w&#39;</span><span class="token punctuation">)</span> <span class="token keyword">as</span> f<span class="token punctuation">:</span></span>
<span class="line">                <span class="token keyword">for</span> cmd <span class="token keyword">in</span> commands<span class="token punctuation">:</span></span>
<span class="line">                    f<span class="token punctuation">.</span>write<span class="token punctuation">(</span><span class="token string-interpolation"><span class="token string">f&quot;</span><span class="token interpolation"><span class="token punctuation">{</span>cmd<span class="token punctuation">}</span></span><span class="token string">\\n&quot;</span></span><span class="token punctuation">)</span></span>
<span class="line">            </span>
<span class="line">            <span class="token keyword">return</span> <span class="token punctuation">{</span></span>
<span class="line">                <span class="token string">&quot;success&quot;</span><span class="token punctuation">:</span> <span class="token boolean">True</span><span class="token punctuation">,</span></span>
<span class="line">                <span class="token string">&quot;message&quot;</span><span class="token punctuation">:</span> <span class="token string-interpolation"><span class="token string">f&quot;Created Metasploit resource script at </span><span class="token interpolation"><span class="token punctuation">{</span>output_file<span class="token punctuation">}</span></span><span class="token string">&quot;</span></span><span class="token punctuation">,</span></span>
<span class="line">                <span class="token string">&quot;file&quot;</span><span class="token punctuation">:</span> output_file</span>
<span class="line">            <span class="token punctuation">}</span></span>
<span class="line">        <span class="token keyword">except</span> Exception <span class="token keyword">as</span> e<span class="token punctuation">:</span></span>
<span class="line">            logger<span class="token punctuation">.</span>error<span class="token punctuation">(</span><span class="token string-interpolation"><span class="token string">f&quot;Error creating resource script: </span><span class="token interpolation"><span class="token punctuation">{</span><span class="token builtin">str</span><span class="token punctuation">(</span>e<span class="token punctuation">)</span><span class="token punctuation">}</span></span><span class="token string">&quot;</span></span><span class="token punctuation">)</span></span>
<span class="line">            <span class="token keyword">return</span> <span class="token punctuation">{</span></span>
<span class="line">                <span class="token string">&quot;success&quot;</span><span class="token punctuation">:</span> <span class="token boolean">False</span><span class="token punctuation">,</span></span>
<span class="line">                <span class="token string">&quot;error&quot;</span><span class="token punctuation">:</span> <span class="token string-interpolation"><span class="token string">f&quot;Failed to create resource script: </span><span class="token interpolation"><span class="token punctuation">{</span><span class="token builtin">str</span><span class="token punctuation">(</span>e<span class="token punctuation">)</span><span class="token punctuation">}</span></span><span class="token string">&quot;</span></span></span>
<span class="line">            <span class="token punctuation">}</span></span>
<span class="line"></span>
<span class="line">    <span class="token keyword">return</span> mcp</span>
<span class="line"></span>
<span class="line"><span class="token keyword">def</span> <span class="token function">parse_args</span><span class="token punctuation">(</span><span class="token punctuation">)</span><span class="token punctuation">:</span></span>
<span class="line">    <span class="token triple-quoted-string string">&quot;&quot;&quot;Parse command line arguments.&quot;&quot;&quot;</span></span>
<span class="line">    parser <span class="token operator">=</span> argparse<span class="token punctuation">.</span>ArgumentParser<span class="token punctuation">(</span>description<span class="token operator">=</span><span class="token string">&quot;Run the Kali MCP Client&quot;</span><span class="token punctuation">)</span></span>
<span class="line">    parser<span class="token punctuation">.</span>add_argument<span class="token punctuation">(</span><span class="token string">&quot;--server&quot;</span><span class="token punctuation">,</span> <span class="token builtin">type</span><span class="token operator">=</span><span class="token builtin">str</span><span class="token punctuation">,</span> default<span class="token operator">=</span>DEFAULT_KALI_SERVER<span class="token punctuation">,</span> </span>
<span class="line">                      <span class="token builtin">help</span><span class="token operator">=</span><span class="token string-interpolation"><span class="token string">f&quot;Kali API server URL (default: </span><span class="token interpolation"><span class="token punctuation">{</span>DEFAULT_KALI_SERVER<span class="token punctuation">}</span></span><span class="token string">)&quot;</span></span><span class="token punctuation">)</span></span>
<span class="line">    parser<span class="token punctuation">.</span>add_argument<span class="token punctuation">(</span><span class="token string">&quot;--timeout&quot;</span><span class="token punctuation">,</span> <span class="token builtin">type</span><span class="token operator">=</span><span class="token builtin">int</span><span class="token punctuation">,</span> default<span class="token operator">=</span>DEFAULT_REQUEST_TIMEOUT<span class="token punctuation">,</span></span>
<span class="line">                      <span class="token builtin">help</span><span class="token operator">=</span><span class="token string-interpolation"><span class="token string">f&quot;Request timeout in seconds (default: </span><span class="token interpolation"><span class="token punctuation">{</span>DEFAULT_REQUEST_TIMEOUT<span class="token punctuation">}</span></span><span class="token string">)&quot;</span></span><span class="token punctuation">)</span></span>
<span class="line">    parser<span class="token punctuation">.</span>add_argument<span class="token punctuation">(</span><span class="token string">&quot;--debug&quot;</span><span class="token punctuation">,</span> action<span class="token operator">=</span><span class="token string">&quot;store_true&quot;</span><span class="token punctuation">,</span> <span class="token builtin">help</span><span class="token operator">=</span><span class="token string">&quot;Enable debug logging&quot;</span><span class="token punctuation">)</span></span>
<span class="line">    <span class="token keyword">return</span> parser<span class="token punctuation">.</span>parse_args<span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line"></span>
<span class="line"><span class="token keyword">def</span> <span class="token function">main</span><span class="token punctuation">(</span><span class="token punctuation">)</span><span class="token punctuation">:</span></span>
<span class="line">    <span class="token triple-quoted-string string">&quot;&quot;&quot;Main entry point for the MCP server.&quot;&quot;&quot;</span></span>
<span class="line">    args <span class="token operator">=</span> parse_args<span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line">    </span>
<span class="line">    <span class="token comment"># Configure logging based on debug flag</span></span>
<span class="line">    <span class="token keyword">if</span> args<span class="token punctuation">.</span>debug<span class="token punctuation">:</span></span>
<span class="line">        logger<span class="token punctuation">.</span>setLevel<span class="token punctuation">(</span>logging<span class="token punctuation">.</span>DEBUG<span class="token punctuation">)</span></span>
<span class="line">        logger<span class="token punctuation">.</span>debug<span class="token punctuation">(</span><span class="token string">&quot;Debug logging enabled&quot;</span><span class="token punctuation">)</span></span>
<span class="line">    </span>
<span class="line">    <span class="token comment"># Initialize the Kali Tools client</span></span>
<span class="line">    kali_client <span class="token operator">=</span> KaliToolsClient<span class="token punctuation">(</span>args<span class="token punctuation">.</span>server<span class="token punctuation">,</span> args<span class="token punctuation">.</span>timeout<span class="token punctuation">)</span></span>
<span class="line">    </span>
<span class="line">    <span class="token comment"># Check server health and log the result</span></span>
<span class="line">    health <span class="token operator">=</span> kali_client<span class="token punctuation">.</span>check_health<span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line">    <span class="token keyword">if</span> <span class="token string">&quot;error&quot;</span> <span class="token keyword">in</span> health<span class="token punctuation">:</span></span>
<span class="line">        logger<span class="token punctuation">.</span>warning<span class="token punctuation">(</span><span class="token string-interpolation"><span class="token string">f&quot;Unable to connect to Kali API server at </span><span class="token interpolation"><span class="token punctuation">{</span>args<span class="token punctuation">.</span>server<span class="token punctuation">}</span></span><span class="token string">: </span><span class="token interpolation"><span class="token punctuation">{</span>health<span class="token punctuation">[</span><span class="token string">&#39;error&#39;</span><span class="token punctuation">]</span><span class="token punctuation">}</span></span><span class="token string">&quot;</span></span><span class="token punctuation">)</span></span>
<span class="line">        logger<span class="token punctuation">.</span>warning<span class="token punctuation">(</span><span class="token string">&quot;MCP server will start, but tool execution may fail&quot;</span><span class="token punctuation">)</span></span>
<span class="line">    <span class="token keyword">else</span><span class="token punctuation">:</span></span>
<span class="line">        logger<span class="token punctuation">.</span>info<span class="token punctuation">(</span><span class="token string-interpolation"><span class="token string">f&quot;Successfully connected to Kali API server at </span><span class="token interpolation"><span class="token punctuation">{</span>args<span class="token punctuation">.</span>server<span class="token punctuation">}</span></span><span class="token string">&quot;</span></span><span class="token punctuation">)</span></span>
<span class="line">        logger<span class="token punctuation">.</span>info<span class="token punctuation">(</span><span class="token string-interpolation"><span class="token string">f&quot;Server health status: </span><span class="token interpolation"><span class="token punctuation">{</span>health<span class="token punctuation">[</span><span class="token string">&#39;status&#39;</span><span class="token punctuation">]</span><span class="token punctuation">}</span></span><span class="token string">&quot;</span></span><span class="token punctuation">)</span></span>
<span class="line">        <span class="token keyword">if</span> <span class="token keyword">not</span> health<span class="token punctuation">.</span>get<span class="token punctuation">(</span><span class="token string">&quot;all_essential_tools_available&quot;</span><span class="token punctuation">,</span> <span class="token boolean">False</span><span class="token punctuation">)</span><span class="token punctuation">:</span></span>
<span class="line">            logger<span class="token punctuation">.</span>warning<span class="token punctuation">(</span><span class="token string">&quot;Not all essential tools are available on the Kali server&quot;</span><span class="token punctuation">)</span></span>
<span class="line">            missing_tools <span class="token operator">=</span> <span class="token punctuation">[</span>tool <span class="token keyword">for</span> tool<span class="token punctuation">,</span> available <span class="token keyword">in</span> health<span class="token punctuation">.</span>get<span class="token punctuation">(</span><span class="token string">&quot;tools_status&quot;</span><span class="token punctuation">,</span> <span class="token punctuation">{</span><span class="token punctuation">}</span><span class="token punctuation">)</span><span class="token punctuation">.</span>items<span class="token punctuation">(</span><span class="token punctuation">)</span> <span class="token keyword">if</span> <span class="token keyword">not</span> available<span class="token punctuation">]</span></span>
<span class="line">            <span class="token keyword">if</span> missing_tools<span class="token punctuation">:</span></span>
<span class="line">                logger<span class="token punctuation">.</span>warning<span class="token punctuation">(</span><span class="token string-interpolation"><span class="token string">f&quot;Missing tools: </span><span class="token interpolation"><span class="token punctuation">{</span><span class="token string">&#39;, &#39;</span><span class="token punctuation">.</span>join<span class="token punctuation">(</span>missing_tools<span class="token punctuation">)</span><span class="token punctuation">}</span></span><span class="token string">&quot;</span></span><span class="token punctuation">)</span></span>
<span class="line">    </span>
<span class="line">    <span class="token comment"># Set up and run the MCP server</span></span>
<span class="line">    mcp <span class="token operator">=</span> setup_mcp_server<span class="token punctuation">(</span>kali_client<span class="token punctuation">)</span></span>
<span class="line">    logger<span class="token punctuation">.</span>info<span class="token punctuation">(</span><span class="token string">&quot;Starting Kali MCP server&quot;</span><span class="token punctuation">)</span></span>
<span class="line">    mcp<span class="token punctuation">.</span>run<span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line">    <span class="token comment"># mcp.run(host=&quot;0.0.0.0&quot;,port=3000,path=&quot;/mcp&quot;,log_level=&quot;debug&quot;)</span></span>
<span class="line"></span>
<span class="line"></span>
<span class="line"><span class="token keyword">if</span> __name__ <span class="token operator">==</span> <span class="token string">&quot;__main__&quot;</span><span class="token punctuation">:</span></span>
<span class="line">    main<span class="token punctuation">(</span><span class="token punctuation">)</span></span>
<span class="line"></span>
<span class="line"></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><p>集成了来自 <a href="https://github.com/PenTestT00ls" target="_blank" rel="noopener noreferrer">https://github.com/PenTestT00ls</a> 的扩展工具集。</p><h2 id="_6-kali-server-py增强版" tabindex="-1"><a class="header-anchor" href="#_6-kali-server-py增强版"><span>6.kali_server.py增强版</span></a></h2><div class="language-text line-numbers-mode" data-highlighter="prismjs" data-ext="text"><pre><code class="language-text"><span class="line">#!/usr/bin/env python3</span>
<span class="line"></span>
<span class="line"># This script connect the MCP AI agent to Kali Linux terminal and API Server.</span>
<span class="line"></span>
<span class="line"># some of the code here was inspired from https://github.com/whit3rabbit0/project_astro , be sure to check them out</span>
<span class="line"></span>
<span class="line">import argparse</span>
<span class="line">import json</span>
<span class="line">import logging</span>
<span class="line">import os</span>
<span class="line">import subprocess</span>
<span class="line">import sys</span>
<span class="line">import traceback</span>
<span class="line">import threading</span>
<span class="line">from datetime import datetime</span>
<span class="line">from typing import Dict, Any</span>
<span class="line">from flask import Flask, request, jsonify</span>
<span class="line"></span>
<span class="line"># Configure logging</span>
<span class="line">logging.basicConfig(</span>
<span class="line">    level=logging.INFO,</span>
<span class="line">    format=&quot;%(asctime)s [%(levelname)s] %(message)s&quot;,</span>
<span class="line">    handlers=[</span>
<span class="line">        logging.StreamHandler(sys.stdout)</span>
<span class="line">    ]</span>
<span class="line">)</span>
<span class="line">logger = logging.getLogger(__name__)</span>
<span class="line"></span>
<span class="line"># Configuration</span>
<span class="line">API_PORT = int(os.environ.get(&quot;API_PORT&quot;, 5000))</span>
<span class="line">DEBUG_MODE = os.environ.get(&quot;DEBUG_MODE&quot;, &quot;0&quot;).lower() in (&quot;1&quot;, &quot;true&quot;, &quot;yes&quot;, &quot;y&quot;)</span>
<span class="line">COMMAND_TIMEOUT = 180  # 5 minutes default timeout</span>
<span class="line"></span>
<span class="line">app = Flask(__name__)</span>
<span class="line"></span>
<span class="line">class CommandExecutor:</span>
<span class="line">    &quot;&quot;&quot;Class to handle command execution with better timeout management&quot;&quot;&quot;</span>
<span class="line">    </span>
<span class="line">    def __init__(self, command: str, timeout: int = COMMAND_TIMEOUT):</span>
<span class="line">        self.command = command</span>
<span class="line">        self.timeout = timeout</span>
<span class="line">        self.process = None</span>
<span class="line">        self.stdout_data = &quot;&quot;</span>
<span class="line">        self.stderr_data = &quot;&quot;</span>
<span class="line">        self.stdout_thread = None</span>
<span class="line">        self.stderr_thread = None</span>
<span class="line">        self.return_code = None</span>
<span class="line">        self.timed_out = False</span>
<span class="line">    </span>
<span class="line">    def _read_stdout(self):</span>
<span class="line">        &quot;&quot;&quot;Thread function to continuously read stdout&quot;&quot;&quot;</span>
<span class="line">        for line in iter(self.process.stdout.readline, &#39;&#39;):</span>
<span class="line">            self.stdout_data += line</span>
<span class="line">    </span>
<span class="line">    def _read_stderr(self):</span>
<span class="line">        &quot;&quot;&quot;Thread function to continuously read stderr&quot;&quot;&quot;</span>
<span class="line">        for line in iter(self.process.stderr.readline, &#39;&#39;):</span>
<span class="line">            self.stderr_data += line</span>
<span class="line">    </span>
<span class="line">    def execute(self) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;Execute the command and handle timeout gracefully&quot;&quot;&quot;</span>
<span class="line">        logger.info(f&quot;Executing command: {self.command}&quot;)</span>
<span class="line">        </span>
<span class="line">        try:</span>
<span class="line">            self.process = subprocess.Popen(</span>
<span class="line">                self.command,</span>
<span class="line">                shell=True,</span>
<span class="line">                stdout=subprocess.PIPE,</span>
<span class="line">                stderr=subprocess.PIPE,</span>
<span class="line">                text=True,</span>
<span class="line">                bufsize=1  # Line buffered</span>
<span class="line">            )</span>
<span class="line">            </span>
<span class="line">            # Start threads to read output continuously</span>
<span class="line">            self.stdout_thread = threading.Thread(target=self._read_stdout)</span>
<span class="line">            self.stderr_thread = threading.Thread(target=self._read_stderr)</span>
<span class="line">            self.stdout_thread.daemon = True</span>
<span class="line">            self.stderr_thread.daemon = True</span>
<span class="line">            self.stdout_thread.start()</span>
<span class="line">            self.stderr_thread.start()</span>
<span class="line">            </span>
<span class="line">            # Wait for the process to complete or timeout</span>
<span class="line">            try:</span>
<span class="line">                self.return_code = self.process.wait(timeout=self.timeout)</span>
<span class="line">                # Process completed, join the threads</span>
<span class="line">                self.stdout_thread.join()</span>
<span class="line">                self.stderr_thread.join()</span>
<span class="line">            except subprocess.TimeoutExpired:</span>
<span class="line">                # Process timed out but we might have partial results</span>
<span class="line">                self.timed_out = True</span>
<span class="line">                logger.warning(f&quot;Command timed out after {self.timeout} seconds. Terminating process.&quot;)</span>
<span class="line">                </span>
<span class="line">                # Try to terminate gracefully first</span>
<span class="line">                self.process.terminate()</span>
<span class="line">                try:</span>
<span class="line">                    self.process.wait(timeout=5)  # Give it 5 seconds to terminate</span>
<span class="line">                except subprocess.TimeoutExpired:</span>
<span class="line">                    # Force kill if it doesn&#39;t terminate</span>
<span class="line">                    logger.warning(&quot;Process not responding to termination. Killing.&quot;)</span>
<span class="line">                    self.process.kill()</span>
<span class="line">                </span>
<span class="line">                # Update final output</span>
<span class="line">                self.return_code = -1</span>
<span class="line">            </span>
<span class="line">            # Always consider it a success if we have output, even with timeout</span>
<span class="line">            success = True if self.timed_out and (self.stdout_data or self.stderr_data) else (self.return_code == 0)</span>
<span class="line">            </span>
<span class="line">            return {</span>
<span class="line">                &quot;stdout&quot;: self.stdout_data,</span>
<span class="line">                &quot;stderr&quot;: self.stderr_data,</span>
<span class="line">                &quot;return_code&quot;: self.return_code,</span>
<span class="line">                &quot;success&quot;: success,</span>
<span class="line">                &quot;timed_out&quot;: self.timed_out,</span>
<span class="line">                &quot;partial_results&quot;: self.timed_out and (self.stdout_data or self.stderr_data)</span>
<span class="line">            }</span>
<span class="line">        </span>
<span class="line">        except Exception as e:</span>
<span class="line">            logger.error(f&quot;Error executing command: {str(e)}&quot;)</span>
<span class="line">            logger.error(traceback.format_exc())</span>
<span class="line">            return {</span>
<span class="line">                &quot;stdout&quot;: self.stdout_data,</span>
<span class="line">                &quot;stderr&quot;: f&quot;Error executing command: {str(e)}\\n{self.stderr_data}&quot;,</span>
<span class="line">                &quot;return_code&quot;: -1,</span>
<span class="line">                &quot;success&quot;: False,</span>
<span class="line">                &quot;timed_out&quot;: False,</span>
<span class="line">                &quot;partial_results&quot;: bool(self.stdout_data or self.stderr_data)</span>
<span class="line">            }</span>
<span class="line"></span>
<span class="line"></span>
<span class="line">def execute_command(command: str) -&gt; Dict[str, Any]:</span>
<span class="line">    &quot;&quot;&quot;</span>
<span class="line">    Execute a shell command and return the result</span>
<span class="line">    </span>
<span class="line">    Args:</span>
<span class="line">        command: The command to execute</span>
<span class="line">        </span>
<span class="line">    Returns:</span>
<span class="line">        A dictionary containing the stdout, stderr, and return code</span>
<span class="line">    &quot;&quot;&quot;</span>
<span class="line">    executor = CommandExecutor(command)</span>
<span class="line">    return executor.execute()</span>
<span class="line"></span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/command&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def generic_command():</span>
<span class="line">    &quot;&quot;&quot;Execute any command provided in the request.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        command = params.get(&quot;command&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        if not command:</span>
<span class="line">            logger.warning(&quot;Command endpoint called without command parameter&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;Command parameter is required&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in command endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/nmap&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def nmap():</span>
<span class="line">    &quot;&quot;&quot;Execute nmap scan with the provided parameters.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        target = params.get(&quot;target&quot;, &quot;&quot;)</span>
<span class="line">        scan_type = params.get(&quot;scan_type&quot;, &quot;-sCV&quot;)</span>
<span class="line">        ports = params.get(&quot;ports&quot;, &quot;&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;-T4 -Pn&quot;)</span>
<span class="line">        </span>
<span class="line">        if not target:</span>
<span class="line">            logger.warning(&quot;Nmap called without target parameter&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;Target parameter is required&quot;</span>
<span class="line">            }), 400        </span>
<span class="line">        </span>
<span class="line">        command = f&quot;nmap {scan_type}&quot;</span>
<span class="line">        </span>
<span class="line">        if ports:</span>
<span class="line">            command += f&quot; -p {ports}&quot;</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            # Basic validation for additional args - more sophisticated validation would be better</span>
<span class="line">            command += f&quot; {additional_args}&quot;</span>
<span class="line">        </span>
<span class="line">        command += f&quot; {target}&quot;</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in nmap endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/gobuster&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def gobuster():</span>
<span class="line">    &quot;&quot;&quot;Execute gobuster with the provided parameters.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        url = params.get(&quot;url&quot;, &quot;&quot;)</span>
<span class="line">        mode = params.get(&quot;mode&quot;, &quot;dir&quot;)</span>
<span class="line">        wordlist = params.get(&quot;wordlist&quot;, &quot;/usr/share/wordlists/dirb/common.txt&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        if not url:</span>
<span class="line">            logger.warning(&quot;Gobuster called without URL parameter&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;URL parameter is required&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        # Validate mode</span>
<span class="line">        if mode not in [&quot;dir&quot;, &quot;dns&quot;, &quot;fuzz&quot;, &quot;vhost&quot;]:</span>
<span class="line">            logger.warning(f&quot;Invalid gobuster mode: {mode}&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: f&quot;Invalid mode: {mode}. Must be one of: dir, dns, fuzz, vhost&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        command = f&quot;gobuster {mode} -u {url} -w {wordlist}&quot;</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command += f&quot; {additional_args}&quot;</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in gobuster endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/dirb&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def dirb():</span>
<span class="line">    &quot;&quot;&quot;Execute dirb with the provided parameters.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        url = params.get(&quot;url&quot;, &quot;&quot;)</span>
<span class="line">        wordlist = params.get(&quot;wordlist&quot;, &quot;/usr/share/wordlists/dirb/common.txt&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        if not url:</span>
<span class="line">            logger.warning(&quot;Dirb called without URL parameter&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;URL parameter is required&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        command = f&quot;dirb {url} {wordlist}&quot;</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command += f&quot; {additional_args}&quot;</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in dirb endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/nikto&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def nikto():</span>
<span class="line">    &quot;&quot;&quot;Execute nikto with the provided parameters.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        target = params.get(&quot;target&quot;, &quot;&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        if not target:</span>
<span class="line">            logger.warning(&quot;Nikto called without target parameter&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;Target parameter is required&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        command = f&quot;nikto -h {target}&quot;</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command += f&quot; {additional_args}&quot;</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in nikto endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/sqlmap&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def sqlmap():</span>
<span class="line">    &quot;&quot;&quot;Execute sqlmap with the provided parameters.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        url = params.get(&quot;url&quot;, &quot;&quot;)</span>
<span class="line">        data = params.get(&quot;data&quot;, &quot;&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        if not url:</span>
<span class="line">            logger.warning(&quot;SQLMap called without URL parameter&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;URL parameter is required&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        command = f&quot;sqlmap -u {url} --batch&quot;</span>
<span class="line">        </span>
<span class="line">        if data:</span>
<span class="line">            command += f&quot; --data=\\&quot;{data}\\&quot;&quot;</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command += f&quot; {additional_args}&quot;</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in sqlmap endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/metasploit&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def metasploit():</span>
<span class="line">    &quot;&quot;&quot;Execute metasploit module with the provided parameters.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        module = params.get(&quot;module&quot;, &quot;&quot;)</span>
<span class="line">        options = params.get(&quot;options&quot;, {})</span>
<span class="line">        </span>
<span class="line">        if not module:</span>
<span class="line">            logger.warning(&quot;Metasploit called without module parameter&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;Module parameter is required&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        # Format options for Metasploit</span>
<span class="line">        options_str = &quot;&quot;</span>
<span class="line">        for key, value in options.items():</span>
<span class="line">            options_str += f&quot; {key}={value}&quot;</span>
<span class="line">        </span>
<span class="line">        # Create an MSF resource script</span>
<span class="line">        resource_content = f&quot;use {module}\\n&quot;</span>
<span class="line">        for key, value in options.items():</span>
<span class="line">            resource_content += f&quot;set {key} {value}\\n&quot;</span>
<span class="line">        resource_content += &quot;exploit\\n&quot;</span>
<span class="line">        </span>
<span class="line">        # Save resource script to a temporary file</span>
<span class="line">        resource_file = &quot;/tmp/mcp_msf_resource.rc&quot;</span>
<span class="line">        with open(resource_file, &quot;w&quot;) as f:</span>
<span class="line">            f.write(resource_content)</span>
<span class="line">        </span>
<span class="line">        command = f&quot;msfconsole -q -r {resource_file}&quot;</span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        </span>
<span class="line">        # Clean up the temporary file</span>
<span class="line">        try:</span>
<span class="line">            os.remove(resource_file)</span>
<span class="line">        except Exception as e:</span>
<span class="line">            logger.warning(f&quot;Error removing temporary resource file: {str(e)}&quot;)</span>
<span class="line">        </span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in metasploit endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line"></span>
<span class="line"></span>
<span class="line"></span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/wpscan&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def wpscan():</span>
<span class="line">    &quot;&quot;&quot;Execute wpscan with the provided parameters.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        url = params.get(&quot;url&quot;, &quot;&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        if not url:</span>
<span class="line">            logger.warning(&quot;WPScan called without URL parameter&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;URL parameter is required&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        command = f&quot;wpscan --url {url}&quot;</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command += f&quot; {additional_args}&quot;</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in wpscan endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/enum4linux&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def enum4linux():</span>
<span class="line">    &quot;&quot;&quot;Execute enum4linux with the provided parameters.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        target = params.get(&quot;target&quot;, &quot;&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;-a&quot;)</span>
<span class="line">        </span>
<span class="line">        if not target:</span>
<span class="line">            logger.warning(&quot;Enum4linux called without target parameter&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;Target parameter is required&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        command = f&quot;enum4linux {additional_args} {target}&quot;</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in enum4linux endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line"># 信息收集工具 - 网络发现和端口扫描</span>
<span class="line">@app.route(&quot;/api/tools/masscan&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def masscan():</span>
<span class="line">    &quot;&quot;&quot;Execute masscan with the provided parameters.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        target = params.get(&quot;target&quot;, &quot;&quot;)</span>
<span class="line">        ports = params.get(&quot;ports&quot;, &quot;1-1000&quot;)</span>
<span class="line">        rate = params.get(&quot;rate&quot;, &quot;1000&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        if not target:</span>
<span class="line">            logger.warning(&quot;Masscan called without target parameter&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;Target parameter is required&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        command = f&quot;masscan -p {ports} --rate={rate} {target}&quot;</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command += f&quot; {additional_args}&quot;</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in masscan endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/zmap&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def zmap():</span>
<span class="line">    &quot;&quot;&quot;Execute zmap with the provided parameters.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        target = params.get(&quot;target&quot;, &quot;&quot;)</span>
<span class="line">        port = params.get(&quot;port&quot;, &quot;80&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        if not target:</span>
<span class="line">            logger.warning(&quot;Zmap called without target parameter&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;Target parameter is required&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        command = f&quot;zmap -p {port} {target}&quot;</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command += f&quot; {additional_args}&quot;</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in zmap endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/unicornscan&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def unicornscan():</span>
<span class="line">    &quot;&quot;&quot;Execute unicornscan with the provided parameters.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        target = params.get(&quot;target&quot;, &quot;&quot;)</span>
<span class="line">        ports = params.get(&quot;ports&quot;, &quot;1-1000&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        if not target:</span>
<span class="line">            logger.warning(&quot;Unicornscan called without target parameter&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;Target parameter is required&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        command = f&quot;unicornscan -mU -p {ports} {target}&quot;</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command += f&quot; {additional_args}&quot;</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in unicornscan endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/netdiscover&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def netdiscover():</span>
<span class="line">    &quot;&quot;&quot;Execute netdiscover with the provided parameters.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        range = params.get(&quot;range&quot;, &quot;192.168.1.0/24&quot;)</span>
<span class="line">        interface = params.get(&quot;interface&quot;, &quot;&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        if not range:</span>
<span class="line">            logger.warning(&quot;Netdiscover called without range parameter&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;Range parameter is required&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        command = f&quot;netdiscover -r {range}&quot;</span>
<span class="line">        </span>
<span class="line">        if interface:</span>
<span class="line">            command += f&quot; -i {interface}&quot;</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command += f&quot; {additional_args}&quot;</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in netdiscover endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/naabu&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def naabu():</span>
<span class="line">    &quot;&quot;&quot;Execute naabu with the provided parameters.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        target = params.get(&quot;target&quot;, &quot;&quot;)</span>
<span class="line">        ports = params.get(&quot;ports&quot;, &quot;&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        if not target:</span>
<span class="line">            logger.warning(&quot;Naabu called without target parameter&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;Target parameter is required&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        command = &quot;naabu&quot;</span>
<span class="line">        </span>
<span class="line">        if ports:</span>
<span class="line">            command += f&quot; -p {ports}&quot;</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command += f&quot; {additional_args}&quot;</span>
<span class="line">        </span>
<span class="line">        command += f&quot; -host {target}&quot;</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in naabu endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/rustscan&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def rustscan():</span>
<span class="line">    &quot;&quot;&quot;Execute rustscan with the provided parameters.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        target = params.get(&quot;target&quot;, &quot;&quot;)</span>
<span class="line">        ports = params.get(&quot;ports&quot;, &quot;&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        if not target:</span>
<span class="line">            logger.warning(&quot;Rustscan called without target parameter&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;Target parameter is required&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        command = &quot;rustscan&quot;</span>
<span class="line">        </span>
<span class="line">        if ports:</span>
<span class="line">            command += f&quot; -p {ports}&quot;</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command += f&quot; {additional_args}&quot;</span>
<span class="line">        </span>
<span class="line">        command += f&quot; {target}&quot;</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in rustscan endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line"># 信息收集工具 - DNS和域名分析</span>
<span class="line">@app.route(&quot;/api/tools/subfinder&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def subfinder():</span>
<span class="line">    &quot;&quot;&quot;Execute subfinder with the provided parameters.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        domain = params.get(&quot;domain&quot;, &quot;&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        if not domain:</span>
<span class="line">            logger.warning(&quot;Subfinder called without domain parameter&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;Domain parameter is required&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        command = f&quot;subfinder -d {domain}&quot;</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command += f&quot; {additional_args}&quot;</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in subfinder endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/amass&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def amass():</span>
<span class="line">    &quot;&quot;&quot;Execute amass with the provided parameters.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        domain = params.get(&quot;domain&quot;, &quot;&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        if not domain:</span>
<span class="line">            logger.warning(&quot;Amass called without domain parameter&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;Domain parameter is required&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        command = f&quot;amass enum -d {domain}&quot;</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command += f&quot; {additional_args}&quot;</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in amass endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/dnsrecon&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def dnsrecon():</span>
<span class="line">    &quot;&quot;&quot;Execute dnsrecon with the provided parameters.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        domain = params.get(&quot;domain&quot;, &quot;&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        if not domain:</span>
<span class="line">            logger.warning(&quot;DNSRecon called without domain parameter&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;Domain parameter is required&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        command = f&quot;dnsrecon -d {domain}&quot;</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command += f&quot; {additional_args}&quot;</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in dnsrecon endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/dnsenum&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def dnsenum():</span>
<span class="line">    &quot;&quot;&quot;Execute dnsenum with the provided parameters.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        domain = params.get(&quot;domain&quot;, &quot;&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        if not domain:</span>
<span class="line">            logger.warning(&quot;DNSEnum called without domain parameter&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;Domain parameter is required&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        command = f&quot;dnsenum {domain}&quot;</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command += f&quot; {additional_args}&quot;</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in dnsenum endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/fierce&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def fierce():</span>
<span class="line">    &quot;&quot;&quot;Execute fierce with the provided parameters.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        domain = params.get(&quot;domain&quot;, &quot;&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        if not domain:</span>
<span class="line">            logger.warning(&quot;Fierce called without domain parameter&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;Domain parameter is required&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        command = f&quot;fierce --domain {domain}&quot;</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command += f&quot; {additional_args}&quot;</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in fierce endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/sublist3r&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def sublist3r():</span>
<span class="line">    &quot;&quot;&quot;Execute Sublist3r with the provided parameters.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        domain = params.get(&quot;domain&quot;, &quot;&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        if not domain:</span>
<span class="line">            logger.warning(&quot;Sublist3r called without domain parameter&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;Domain parameter is required&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        command = f&quot;sublist3r -d {domain}&quot;</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command += f&quot; {additional_args}&quot;</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in sublist3r endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/findomain&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def findomain():</span>
<span class="line">    &quot;&quot;&quot;Execute findomain with the provided parameters.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        domain = params.get(&quot;domain&quot;, &quot;&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        if not domain:</span>
<span class="line">            logger.warning(&quot;Findomain called without domain parameter&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;Domain parameter is required&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        command = f&quot;findomain -t {domain}&quot;</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command += f&quot; {additional_args}&quot;</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in findomain endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/whois&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def whois():</span>
<span class="line">    &quot;&quot;&quot;Execute whois with the provided parameters.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        domain = params.get(&quot;domain&quot;, &quot;&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        if not domain:</span>
<span class="line">            logger.warning(&quot;Whois called without domain parameter&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;Domain parameter is required&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        command = f&quot;whois {domain}&quot;</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command += f&quot; {additional_args}&quot;</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in whois endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line"># 信息收集工具 - 网络服务识别</span>
<span class="line">@app.route(&quot;/api/tools/whatweb&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def whatweb():</span>
<span class="line">    &quot;&quot;&quot;Execute whatweb with the provided parameters.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        target = params.get(&quot;target&quot;, &quot;&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        if not target:</span>
<span class="line">            logger.warning(&quot;Whatweb called without target parameter&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;Target parameter is required&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        command = f&quot;whatweb {target}&quot;</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command += f&quot; {additional_args}&quot;</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in whatweb endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/wafw00f&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def wafw00f():</span>
<span class="line">    &quot;&quot;&quot;Execute wafw00f with the provided parameters.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        target = params.get(&quot;target&quot;, &quot;&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        if not target:</span>
<span class="line">            logger.warning(&quot;Wafw00f called without target parameter&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;Target parameter is required&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        command = f&quot;wafw00f {target}&quot;</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command += f&quot; {additional_args}&quot;</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in wafw00f endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line"># 信息收集工具 - Web目录和文件扫描</span>
<span class="line">@app.route(&quot;/api/tools/dirsearch&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def dirsearch():</span>
<span class="line">    &quot;&quot;&quot;Execute dirsearch with the provided parameters.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        url = params.get(&quot;url&quot;, &quot;&quot;)</span>
<span class="line">        wordlist = params.get(&quot;wordlist&quot;, &quot;/usr/share/wordlists/dirb/common.txt&quot;)</span>
<span class="line">        extensions = params.get(&quot;extensions&quot;, &quot;&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        if not url:</span>
<span class="line">            logger.warning(&quot;Dirsearch called without url parameter&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;URL parameter is required&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        command = f&quot;dirsearch -u {url} -w {wordlist}&quot;</span>
<span class="line">        </span>
<span class="line">        if extensions:</span>
<span class="line">            command += f&quot; -e {extensions}&quot;</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command += f&quot; {additional_args}&quot;</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in dirsearch endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/feroxbuster&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def feroxbuster():</span>
<span class="line">    &quot;&quot;&quot;Execute feroxbuster with the provided parameters.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        url = params.get(&quot;url&quot;, &quot;&quot;)</span>
<span class="line">        wordlist = params.get(&quot;wordlist&quot;, &quot;/usr/share/wordlists/dirb/common.txt&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        if not url:</span>
<span class="line">            logger.warning(&quot;Feroxbuster called without url parameter&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;URL parameter is required&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        command = f&quot;feroxbuster -u {url} -w {wordlist}&quot;</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command += f&quot; {additional_args}&quot;</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in feroxbuster endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/katana&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def katana():</span>
<span class="line">    &quot;&quot;&quot;Execute katana with the provided parameters.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        url = params.get(&quot;url&quot;, &quot;&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        if not url:</span>
<span class="line">            logger.warning(&quot;Katana called without url parameter&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;URL parameter is required&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        command = f&quot;katana -u {url}&quot;</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command += f&quot; {additional_args}&quot;</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in katana endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/meg&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def meg():</span>
<span class="line">    &quot;&quot;&quot;Execute meg with the provided parameters.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        url = params.get(&quot;url&quot;, &quot;&quot;)</span>
<span class="line">        wordlist = params.get(&quot;wordlist&quot;, &quot;/usr/share/wordlists/dirb/common.txt&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        if not url:</span>
<span class="line">            logger.warning(&quot;Meg called without url parameter&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;URL parameter is required&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        command = f&quot;meg {url} {wordlist}&quot;</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command += f&quot; {additional_args}&quot;</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in meg endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/arjun&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def arjun():</span>
<span class="line">    &quot;&quot;&quot;Execute arjun with the provided parameters.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        url = params.get(&quot;url&quot;, &quot;&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        if not url:</span>
<span class="line">            logger.warning(&quot;Arjun called without url parameter&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;URL parameter is required&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        command = f&quot;arjun -u {url}&quot;</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command += f&quot; {additional_args}&quot;</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in arjun endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/paramspider&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def paramspider():</span>
<span class="line">    &quot;&quot;&quot;Execute paramspider with the provided parameters.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        domain = params.get(&quot;domain&quot;, &quot;&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        if not domain:</span>
<span class="line">            logger.warning(&quot;ParamSpider called without domain parameter&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;Domain parameter is required&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        command = f&quot;paramspider --domain {domain}&quot;</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command += f&quot; {additional_args}&quot;</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in paramspider endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/waybackurls&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def waybackurls():</span>
<span class="line">    &quot;&quot;&quot;Execute waybackurls with the provided parameters.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        domain = params.get(&quot;domain&quot;, &quot;&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        if not domain:</span>
<span class="line">            logger.warning(&quot;Waybackurls called without domain parameter&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;Domain parameter is required&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        command = f&quot;waybackurls {domain}&quot;</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command += f&quot; {additional_args}&quot;</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in waybackurls endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/gau&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def gau():</span>
<span class="line">    &quot;&quot;&quot;Execute gau with the provided parameters.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        domain = params.get(&quot;domain&quot;, &quot;&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        if not domain:</span>
<span class="line">            logger.warning(&quot;Gau called without domain parameter&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;Domain parameter is required&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        command = f&quot;gau {domain}&quot;</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command += f&quot; {additional_args}&quot;</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in gau endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line"># 漏洞分析工具 - 网络漏洞扫描</span>
<span class="line">@app.route(&quot;/api/tools/nuclei&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def nuclei():</span>
<span class="line">    &quot;&quot;&quot;Execute nuclei with the provided parameters.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        target = params.get(&quot;target&quot;, &quot;&quot;)</span>
<span class="line">        templates = params.get(&quot;templates&quot;, &quot;&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        if not target:</span>
<span class="line">            logger.warning(&quot;Nuclei called without target parameter&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;Target parameter is required&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        command = f&quot;nuclei -u {target}&quot;</span>
<span class="line">        </span>
<span class="line">        if templates:</span>
<span class="line">            command += f&quot; -t {templates}&quot;</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command += f&quot; {additional_args}&quot;</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in nuclei endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/openvas&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def openvas():</span>
<span class="line">    &quot;&quot;&quot;Execute OpenVAS with the provided parameters.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        target = params.get(&quot;target&quot;, &quot;&quot;)</span>
<span class="line">        scan_config = params.get(&quot;scan_config&quot;, &quot;Full and fast&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        if not target:</span>
<span class="line">            logger.warning(&quot;OpenVAS called without target parameter&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;Target parameter is required&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        # OpenVAS 通常通过 omp 命令进行扫描</span>
<span class="line">        command = f&quot;omp --target={target} --config-name=\\&quot;{scan_config}\\&quot;&quot;</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command += f&quot; {additional_args}&quot;</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in openvas endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/vulmap&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def vulmap():</span>
<span class="line">    &quot;&quot;&quot;Execute vulmap with the provided parameters.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        target = params.get(&quot;target&quot;, &quot;&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        if not target:</span>
<span class="line">            logger.warning(&quot;Vulmap called without target parameter&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;Target parameter is required&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        command = f&quot;vulmap -u {target}&quot;</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command += f&quot; {additional_args}&quot;</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in vulmap endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/lynis&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def lynis():</span>
<span class="line">    &quot;&quot;&quot;Execute lynis with the provided parameters.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        target = params.get(&quot;target&quot;, &quot;&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        if not target:</span>
<span class="line">            logger.warning(&quot;Lynis called without target parameter&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;Target parameter is required&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        command = f&quot;lynis audit system&quot;</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command += f&quot; {additional_args}&quot;</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in lynis endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/chkrootkit&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def chkrootkit():</span>
<span class="line">    &quot;&quot;&quot;Execute chkrootkit with the provided parameters.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        command = &quot;chkrootkit&quot;</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command += f&quot; {additional_args}&quot;</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in chkrootkit endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/rkhunter&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def rkhunter():</span>
<span class="line">    &quot;&quot;&quot;Execute rkhunter with the provided parameters.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        command = &quot;rkhunter --check&quot;</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command += f&quot; {additional_args}&quot;</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in rkhunter endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/clamav&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def clamav():</span>
<span class="line">    &quot;&quot;&quot;Execute clamav with the provided parameters.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        target = params.get(&quot;target&quot;, &quot;&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        if not target:</span>
<span class="line">            logger.warning(&quot;ClamAV called without target parameter&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;Target parameter is required&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        command = f&quot;clamscan {target}&quot;</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command += f&quot; {additional_args}&quot;</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in clamav endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line"></span>
<span class="line"># Web应用分析工具</span>
<span class="line"></span>
<span class="line"></span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/joomscan&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def joomscan():</span>
<span class="line">    &quot;&quot;&quot;Execute joomscan with the provided parameters.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        url = params.get(&quot;url&quot;, &quot;&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        if not url:</span>
<span class="line">            logger.warning(&quot;JoomScan called without url parameter&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;URL parameter is required&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        command = f&quot;joomscan -u {url}&quot;</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command += f&quot; {additional_args}&quot;</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in joomscan endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/droopescan&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def droopescan():</span>
<span class="line">    &quot;&quot;&quot;Execute droopescan with the provided parameters.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        url = params.get(&quot;url&quot;, &quot;&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        if not url:</span>
<span class="line">            logger.warning(&quot;Droopescan called without url parameter&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;URL parameter is required&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        command = f&quot;droopescan scan drupal -u {url}&quot;</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command += f&quot; {additional_args}&quot;</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in droopescan endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/cmsmap&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def cmsmap():</span>
<span class="line">    &quot;&quot;&quot;Execute cmsmap with the provided parameters.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        url = params.get(&quot;url&quot;, &quot;&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        if not url:</span>
<span class="line">            logger.warning(&quot;CMSMap called without url parameter&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;URL parameter is required&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        command = f&quot;cmsmap -t {url}&quot;</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command += f&quot; {additional_args}&quot;</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in cmsmap endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/wapiti&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def wapiti():</span>
<span class="line">    &quot;&quot;&quot;Execute wapiti with the provided parameters.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        url = params.get(&quot;url&quot;, &quot;&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        if not url:</span>
<span class="line">            logger.warning(&quot;Wapiti called without url parameter&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;URL parameter is required&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        command = f&quot;wapiti -u {url}&quot;</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command += f&quot; {additional_args}&quot;</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in wapiti endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/arachni&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def arachni():</span>
<span class="line">    &quot;&quot;&quot;Execute arachni with the provided parameters.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        url = params.get(&quot;url&quot;, &quot;&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        if not url:</span>
<span class="line">            logger.warning(&quot;Arachni called without url parameter&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;URL parameter is required&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        command = f&quot;arachni {url}&quot;</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command += f&quot; {additional_args}&quot;</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in arachni endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/netsparker&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def netsparker():</span>
<span class="line">    &quot;&quot;&quot;Execute Netsparker with the provided parameters.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        url = params.get(&quot;url&quot;, &quot;&quot;)</span>
<span class="line">        scan_profile = params.get(&quot;scan_profile&quot;, &quot;Full Scan&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        if not url:</span>
<span class="line">            logger.warning(&quot;Netsparker called without url parameter&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;URL parameter is required&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        # Netsparker 通常通过命令行工具进行扫描</span>
<span class="line">        command = f&quot;netsparker -u {url} --profile=\\&quot;{scan_profile}\\&quot;&quot;</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command += f&quot; {additional_args}&quot;</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in netsparker endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/skipfish&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def skipfish():</span>
<span class="line">    &quot;&quot;&quot;Execute skipfish with the provided parameters.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        url = params.get(&quot;url&quot;, &quot;&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        if not url:</span>
<span class="line">            logger.warning(&quot;Skipfish called without url parameter&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;URL parameter is required&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        command = f&quot;skipfish -o /tmp/skipfish_output {url}&quot;</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command += f&quot; {additional_args}&quot;</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in skipfish endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line"># 密码攻击类工具</span>
<span class="line">@app.route(&quot;/api/tools/hydra&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def hydra():</span>
<span class="line">    &quot;&quot;&quot;Execute hydra password cracking tool.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        target = params.get(&quot;target&quot;, &quot;&quot;)</span>
<span class="line">        service = params.get(&quot;service&quot;, &quot;&quot;)</span>
<span class="line">        username = params.get(&quot;username&quot;, &quot;&quot;)</span>
<span class="line">        username_file = params.get(&quot;username_file&quot;, &quot;&quot;)</span>
<span class="line">        password = params.get(&quot;password&quot;, &quot;&quot;)</span>
<span class="line">        password_file = params.get(&quot;password_file&quot;, &quot;&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        if not target or not service:</span>
<span class="line">            logger.warning(&quot;Hydra called without required parameters&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;Target and service parameters are required&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        command_parts = [&quot;hydra&quot;]</span>
<span class="line">        </span>
<span class="line">        if username:</span>
<span class="line">            command_parts.extend([&quot;-l&quot;, username])</span>
<span class="line">        elif username_file:</span>
<span class="line">            command_parts.extend([&quot;-L&quot;, username_file])</span>
<span class="line">        </span>
<span class="line">        if password:</span>
<span class="line">            command_parts.extend([&quot;-p&quot;, password])</span>
<span class="line">        elif password_file:</span>
<span class="line">            command_parts.extend([&quot;-P&quot;, password_file])</span>
<span class="line">        </span>
<span class="line">        command_parts.extend([service, target])</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command_parts.append(additional_args)</span>
<span class="line">        </span>
<span class="line">        command = &quot; &quot;.join(command_parts)</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in hydra endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/john&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def john():</span>
<span class="line">    &quot;&quot;&quot;Execute john the ripper password cracker.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        hash_file = params.get(&quot;hash_file&quot;, &quot;&quot;)</span>
<span class="line">        wordlist = params.get(&quot;wordlist&quot;, &quot;/usr/share/wordlists/rockyou.txt&quot;)</span>
<span class="line">        format_type = params.get(&quot;format_type&quot;, &quot;&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        if not hash_file:</span>
<span class="line">            logger.warning(&quot;John called without hash_file parameter&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;Hash file parameter is required&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        command_parts = [&quot;john&quot;]</span>
<span class="line">        </span>
<span class="line">        if wordlist:</span>
<span class="line">            command_parts.extend([&quot;--wordlist&quot;, wordlist])</span>
<span class="line">        </span>
<span class="line">        if format_type:</span>
<span class="line">            command_parts.extend([&quot;--format&quot;, format_type])</span>
<span class="line">        </span>
<span class="line">        command_parts.append(hash_file)</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command_parts.append(additional_args)</span>
<span class="line">        </span>
<span class="line">        command = &quot; &quot;.join(command_parts)</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in john endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/hashcat&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def hashcat():</span>
<span class="line">    &quot;&quot;&quot;Execute hashcat password recovery tool.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        hash_value = params.get(&quot;hash&quot;, &quot;&quot;)</span>
<span class="line">        hash_type = params.get(&quot;hash_type&quot;, &quot;0&quot;)</span>
<span class="line">        wordlist = params.get(&quot;wordlist&quot;, &quot;/usr/share/wordlists/rockyou.txt&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        if not hash_value:</span>
<span class="line">            logger.warning(&quot;Hashcat called without hash parameter&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;Hash parameter is required&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        command_parts = [&quot;hashcat&quot;, &quot;-m&quot;, hash_type, &quot;-a&quot;, &quot;0&quot;]</span>
<span class="line">        </span>
<span class="line">        if wordlist:</span>
<span class="line">            command_parts.append(wordlist)</span>
<span class="line">        </span>
<span class="line">        command_parts.append(hash_value)</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command_parts.append(additional_args)</span>
<span class="line">        </span>
<span class="line">        command = &quot; &quot;.join(command_parts)</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in hashcat endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/medusa&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def medusa():</span>
<span class="line">    &quot;&quot;&quot;Execute medusa network login cracker.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        target = params.get(&quot;target&quot;, &quot;&quot;)</span>
<span class="line">        service = params.get(&quot;service&quot;, &quot;&quot;)</span>
<span class="line">        username = params.get(&quot;username&quot;, &quot;&quot;)</span>
<span class="line">        username_file = params.get(&quot;username_file&quot;, &quot;&quot;)</span>
<span class="line">        password = params.get(&quot;password&quot;, &quot;&quot;)</span>
<span class="line">        password_file = params.get(&quot;password_file&quot;, &quot;&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        if not target or not service:</span>
<span class="line">            logger.warning(&quot;Medusa called without required parameters&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;Target and service parameters are required&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        command_parts = [&quot;medusa&quot;, &quot;-h&quot;, target, &quot;-M&quot;, service]</span>
<span class="line">        </span>
<span class="line">        if username:</span>
<span class="line">            command_parts.extend([&quot;-u&quot;, username])</span>
<span class="line">        elif username_file:</span>
<span class="line">            command_parts.extend([&quot;-U&quot;, username_file])</span>
<span class="line">        </span>
<span class="line">        if password:</span>
<span class="line">            command_parts.extend([&quot;-p&quot;, password])</span>
<span class="line">        elif password_file:</span>
<span class="line">            command_parts.extend([&quot;-P&quot;, password_file])</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command_parts.append(additional_args)</span>
<span class="line">        </span>
<span class="line">        command = &quot; &quot;.join(command_parts)</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in medusa endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/patator&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def patator():</span>
<span class="line">    &quot;&quot;&quot;Execute patator multi-purpose brute-forcer.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        module = params.get(&quot;module&quot;, &quot;&quot;)</span>
<span class="line">        target = params.get(&quot;target&quot;, &quot;&quot;)</span>
<span class="line">        username = params.get(&quot;username&quot;, &quot;&quot;)</span>
<span class="line">        username_file = params.get(&quot;username_file&quot;, &quot;&quot;)</span>
<span class="line">        password = params.get(&quot;password&quot;, &quot;&quot;)</span>
<span class="line">        password_file = params.get(&quot;password_file&quot;, &quot;&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        if not module or not target:</span>
<span class="line">            logger.warning(&quot;Patator called without required parameters&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;Module and target parameters are required&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        command_parts = [&quot;patator&quot;, module, &quot;host&quot;, target]</span>
<span class="line">        </span>
<span class="line">        if username:</span>
<span class="line">            command_parts.extend([&quot;user&quot;, username])</span>
<span class="line">        elif username_file:</span>
<span class="line">            command_parts.extend([&quot;user_file&quot;, username_file])</span>
<span class="line">        </span>
<span class="line">        if password:</span>
<span class="line">            command_parts.extend([&quot;password&quot;, password])</span>
<span class="line">        elif password_file:</span>
<span class="line">            command_parts.extend([&quot;password_file&quot;, password_file])</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command_parts.append(additional_args)</span>
<span class="line">        </span>
<span class="line">        command = &quot; &quot;.join(command_parts)</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in patator endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/crowbar&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def crowbar():</span>
<span class="line">    &quot;&quot;&quot;Execute crowbar brute force tool.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        target = params.get(&quot;target&quot;, &quot;&quot;)</span>
<span class="line">        service = params.get(&quot;service&quot;, &quot;&quot;)</span>
<span class="line">        username = params.get(&quot;username&quot;, &quot;&quot;)</span>
<span class="line">        username_file = params.get(&quot;username_file&quot;, &quot;&quot;)</span>
<span class="line">        password = params.get(&quot;password&quot;, &quot;&quot;)</span>
<span class="line">        password_file = params.get(&quot;password_file&quot;, &quot;&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        if not target or not service:</span>
<span class="line">            logger.warning(&quot;Crowbar called without required parameters&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;Target and service parameters are required&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        command_parts = [&quot;crowbar&quot;, &quot;-b&quot;, service, &quot;-s&quot;, target]</span>
<span class="line">        </span>
<span class="line">        if username:</span>
<span class="line">            command_parts.extend([&quot;-u&quot;, username])</span>
<span class="line">        elif username_file:</span>
<span class="line">            command_parts.extend([&quot;-U&quot;, username_file])</span>
<span class="line">        </span>
<span class="line">        if password:</span>
<span class="line">            command_parts.extend([&quot;-p&quot;, password])</span>
<span class="line">        elif password_file:</span>
<span class="line">            command_parts.extend([&quot;-P&quot;, password_file])</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command_parts.append(additional_args)</span>
<span class="line">        </span>
<span class="line">        command = &quot; &quot;.join(command_parts)</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in crowbar endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line"></span>
<span class="line"># 无线攻击类工具</span>
<span class="line">@app.route(&quot;/api/tools/aircrack&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def aircrack():</span>
<span class="line">    &quot;&quot;&quot;Execute aircrack-ng wireless security tool.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        interface = params.get(&quot;interface&quot;, &quot;&quot;)</span>
<span class="line">        bssid = params.get(&quot;bssid&quot;, &quot;&quot;)</span>
<span class="line">        capture_file = params.get(&quot;capture_file&quot;, &quot;&quot;)</span>
<span class="line">        wordlist = params.get(&quot;wordlist&quot;, &quot;/usr/share/wordlists/rockyou.txt&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        if not interface and not capture_file:</span>
<span class="line">            logger.warning(&quot;Aircrack called without interface or capture file parameter&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;Interface or capture file parameter is required&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        command_parts = [&quot;aircrack-ng&quot;]</span>
<span class="line">        </span>
<span class="line">        if bssid:</span>
<span class="line">            command_parts.extend([&quot;-b&quot;, bssid])</span>
<span class="line">        </span>
<span class="line">        if wordlist:</span>
<span class="line">            command_parts.extend([&quot;-w&quot;, wordlist])</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command_parts.append(additional_args)</span>
<span class="line">        </span>
<span class="line">        if capture_file:</span>
<span class="line">            command_parts.append(capture_file)</span>
<span class="line">        else:</span>
<span class="line">            # If no capture file, start monitoring mode</span>
<span class="line">            command_parts.extend([&quot;-a&quot;, &quot;1&quot;, interface])</span>
<span class="line">        </span>
<span class="line">        command = &quot; &quot;.join(command_parts)</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in aircrack endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/reaver&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def reaver():</span>
<span class="line">    &quot;&quot;&quot;Execute reaver WPS attack tool.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        interface = params.get(&quot;interface&quot;, &quot;&quot;)</span>
<span class="line">        bssid = params.get(&quot;bssid&quot;, &quot;&quot;)</span>
<span class="line">        channel = params.get(&quot;channel&quot;, &quot;&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        if not interface or not bssid:</span>
<span class="line">            logger.warning(&quot;Reaver called without interface or BSSID parameter&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;Interface and BSSID parameters are required&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        command = f&quot;reaver -i {interface} -b {bssid}&quot;</span>
<span class="line">        </span>
<span class="line">        if channel:</span>
<span class="line">            command += f&quot; -c {channel}&quot;</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command += f&quot; {additional_args}&quot;</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in reaver endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/wifite&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def wifite():</span>
<span class="line">    &quot;&quot;&quot;Execute wifite automated wireless attack tool.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        interface = params.get(&quot;interface&quot;, &quot;&quot;)</span>
<span class="line">        target_bssid = params.get(&quot;target_bssid&quot;, &quot;&quot;)</span>
<span class="line">        channel = params.get(&quot;channel&quot;, &quot;&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        if not interface:</span>
<span class="line">            logger.warning(&quot;Wifite called without interface parameter&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;Interface parameter is required&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        command = f&quot;wifite -i {interface}&quot;</span>
<span class="line">        </span>
<span class="line">        if target_bssid:</span>
<span class="line">            command += f&quot; --bssid {target_bssid}&quot;</span>
<span class="line">        </span>
<span class="line">        if channel:</span>
<span class="line">            command += f&quot; --channel {channel}&quot;</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command += f&quot; {additional_args}&quot;</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in wifite endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/wifiphisher&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def wifiphisher():</span>
<span class="line">    &quot;&quot;&quot;Execute wifiphisher wireless phishing tool.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        interface = params.get(&quot;interface&quot;, &quot;&quot;)</span>
<span class="line">        channel = params.get(&quot;channel&quot;, &quot;&quot;)</span>
<span class="line">        essid = params.get(&quot;essid&quot;, &quot;&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        if not interface:</span>
<span class="line">            logger.warning(&quot;Wifiphisher called without interface parameter&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;Interface parameter is required&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        command = f&quot;wifiphisher -i {interface}&quot;</span>
<span class="line">        </span>
<span class="line">        if channel:</span>
<span class="line">            command += f&quot; -c {channel}&quot;</span>
<span class="line">        </span>
<span class="line">        if essid:</span>
<span class="line">            command += f&quot; -e {essid}&quot;</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command += f&quot; {additional_args}&quot;</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in wifiphisher endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line"># 漏洞利用类工具</span>
<span class="line">@app.route(&quot;/api/tools/beef&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def beef():</span>
<span class="line">    &quot;&quot;&quot;Execute BeEF browser exploitation framework.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        hook_url = params.get(&quot;hook_url&quot;, &quot;&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        command = &quot;beef-xss&quot;</span>
<span class="line">        </span>
<span class="line">        if hook_url:</span>
<span class="line">            command += f&quot; --hook-url {hook_url}&quot;</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command += f&quot; {additional_args}&quot;</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in beef endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/empire&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def empire():</span>
<span class="line">    &quot;&quot;&quot;Execute Empire post-exploitation framework.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        listener_name = params.get(&quot;listener_name&quot;, &quot;&quot;)</span>
<span class="line">        listener_type = params.get(&quot;listener_type&quot;, &quot;http&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        command = &quot;powershell-empire&quot;</span>
<span class="line">        </span>
<span class="line">        if listener_name:</span>
<span class="line">            command += f&quot; --listener {listener_name}&quot;</span>
<span class="line">        </span>
<span class="line">        if listener_type:</span>
<span class="line">            command += f&quot; --type {listener_type}&quot;</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command += f&quot; {additional_args}&quot;</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in empire endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/set&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def set():</span>
<span class="line">    &quot;&quot;&quot;Execute Social Engineer Toolkit.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        attack_vector = params.get(&quot;attack_vector&quot;, &quot;&quot;)</span>
<span class="line">        payload = params.get(&quot;payload&quot;, &quot;&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        if not attack_vector:</span>
<span class="line">            logger.warning(&quot;SET called without attack vector parameter&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;Attack vector parameter is required&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        command = f&quot;setoolkit --attack {attack_vector}&quot;</span>
<span class="line">        </span>
<span class="line">        if payload:</span>
<span class="line">            command += f&quot; --payload {payload}&quot;</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command += f&quot; {additional_args}&quot;</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in set endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/gophish&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def gophish():</span>
<span class="line">    &quot;&quot;&quot;Execute GoPhish phishing framework.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        config_file = params.get(&quot;config_file&quot;, &quot;&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        command = &quot;gophish&quot;</span>
<span class="line">        </span>
<span class="line">        if config_file:</span>
<span class="line">            command += f&quot; --config {config_file}&quot;</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command += f&quot; {additional_args}&quot;</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in gophish endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line"># 后渗透测试类工具</span>
<span class="line">@app.route(&quot;/api/tools/mimikatz&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def mimikatz():</span>
<span class="line">    &quot;&quot;&quot;Execute Mimikatz Windows credential extraction tool.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        command = params.get(&quot;command&quot;, &quot;&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        if not command:</span>
<span class="line">            logger.warning(&quot;Mimikatz called without command parameter&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;Command parameter is required&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        full_command = f&quot;mimikatz {command}&quot;</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            full_command += f&quot; {additional_args}&quot;</span>
<span class="line">        </span>
<span class="line">        result = execute_command(full_command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in mimikatz endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/powersploit&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def powersploit():</span>
<span class="line">    &quot;&quot;&quot;Execute PowerSploit PowerShell penetration testing framework.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        module = params.get(&quot;module&quot;, &quot;&quot;)</span>
<span class="line">        script_path = params.get(&quot;script_path&quot;, &quot;&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        if not module and not script_path:</span>
<span class="line">            logger.warning(&quot;PowerSploit called without module or script path parameter&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;Module or script path parameter is required&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        if script_path:</span>
<span class="line">            command = f&quot;powershell -ExecutionPolicy Bypass -File {script_path}&quot;</span>
<span class="line">        else:</span>
<span class="line">            command = f&quot;powershell -ExecutionPolicy Bypass -Command \\&quot;Import-Module {module}; Invoke-{module}\\&quot;&quot;</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command += f&quot; {additional_args}&quot;</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in powersploit endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/psexec&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def psexec():</span>
<span class="line">    &quot;&quot;&quot;Execute PsExec remote execution tool.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        target = params.get(&quot;target&quot;, &quot;&quot;)</span>
<span class="line">        command = params.get(&quot;command&quot;, &quot;&quot;)</span>
<span class="line">        username = params.get(&quot;username&quot;, &quot;&quot;)</span>
<span class="line">        password = params.get(&quot;password&quot;, &quot;&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        if not target or not command:</span>
<span class="line">            logger.warning(&quot;PsExec called without target or command parameter&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;Target and command parameters are required&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        command_parts = [&quot;psexec&quot;, &quot;\\\\&quot; + target, &quot;-s&quot;, &quot;-d&quot;]</span>
<span class="line">        </span>
<span class="line">        if username:</span>
<span class="line">            command_parts.extend([&quot;-u&quot;, username])</span>
<span class="line">        </span>
<span class="line">        if password:</span>
<span class="line">            command_parts.extend([&quot;-p&quot;, password])</span>
<span class="line">        </span>
<span class="line">        command_parts.append(command)</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command_parts.append(additional_args)</span>
<span class="line">        </span>
<span class="line">        full_command = &quot; &quot;.join(command_parts)</span>
<span class="line">        </span>
<span class="line">        result = execute_command(full_command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in psexec endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/winexe&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def winexe():</span>
<span class="line">    &quot;&quot;&quot;Execute Winexe Windows remote command execution tool.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        target = params.get(&quot;target&quot;, &quot;&quot;)</span>
<span class="line">        command = params.get(&quot;command&quot;, &quot;&quot;)</span>
<span class="line">        username = params.get(&quot;username&quot;, &quot;&quot;)</span>
<span class="line">        password = params.get(&quot;password&quot;, &quot;&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        if not target or not command:</span>
<span class="line">            logger.warning(&quot;Winexe called without target or command parameter&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;Target and command parameters are required&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        command_parts = [&quot;winexe&quot;, &quot;//&quot; + target]</span>
<span class="line">        </span>
<span class="line">        if username:</span>
<span class="line">            command_parts.extend([&quot;-U&quot;, username])</span>
<span class="line">        </span>
<span class="line">        if password:</span>
<span class="line">            command_parts.extend([&quot;-P&quot;, password])</span>
<span class="line">        </span>
<span class="line">        command_parts.extend([&quot;cmd&quot;, &quot;/c&quot;, command])</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command_parts.append(additional_args)</span>
<span class="line">        </span>
<span class="line">        full_command = &quot; &quot;.join(command_parts)</span>
<span class="line">        </span>
<span class="line">        result = execute_command(full_command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in winexe endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line"># Web Scanning and Crawling Tools</span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/ffuf&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def ffuf():</span>
<span class="line">    &quot;&quot;&quot;Execute FFuF (Fuzz Faster U Fool) web fuzzing tool.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        url = params.get(&quot;url&quot;, &quot;&quot;)</span>
<span class="line">        wordlist = params.get(&quot;wordlist&quot;, &quot;/usr/share/wordlists/dirb/common.txt&quot;)</span>
<span class="line">        extensions = params.get(&quot;extensions&quot;, &quot;&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        if not url:</span>
<span class="line">            logger.warning(&quot;FFuF called without URL parameter&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;URL parameter is required&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        command = f&quot;ffuf -u {url}/FUZZ&quot;</span>
<span class="line">        </span>
<span class="line">        if wordlist:</span>
<span class="line">            command += f&quot; -w {wordlist}&quot;</span>
<span class="line">        </span>
<span class="line">        if extensions:</span>
<span class="line">            command += f&quot; -e {extensions}&quot;</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command += f&quot; {additional_args}&quot;</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in ffuf endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/wfuzz&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def wfuzz():</span>
<span class="line">    &quot;&quot;&quot;Execute Wfuzz web application fuzzer.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        url = params.get(&quot;url&quot;, &quot;&quot;)</span>
<span class="line">        wordlist = params.get(&quot;wordlist&quot;, &quot;/usr/share/wordlists/dirb/common.txt&quot;)</span>
<span class="line">        payload = params.get(&quot;payload&quot;, &quot;FUZZ&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        if not url:</span>
<span class="line">            logger.warning(&quot;Wfuzz called without URL parameter&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;URL parameter is required&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        command = f&quot;wfuzz -c -z file,{wordlist} --hc 404 {url}&quot;</span>
<span class="line">        </span>
<span class="line">        if payload != &quot;FUZZ&quot;:</span>
<span class="line">            command = f&quot;wfuzz -c -z file,{wordlist} -d \\&quot;{payload}\\&quot; {url}&quot;</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command += f&quot; {additional_args}&quot;</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in wfuzz endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/cewl&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def cewl():</span>
<span class="line">    &quot;&quot;&quot;Execute CeWL (Custom Word List generator) tool.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        url = params.get(&quot;url&quot;, &quot;&quot;)</span>
<span class="line">        depth = params.get(&quot;depth&quot;, &quot;2&quot;)</span>
<span class="line">        min_word_length = params.get(&quot;min_word_length&quot;, &quot;3&quot;)</span>
<span class="line">        output_file = params.get(&quot;output_file&quot;, &quot;&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        if not url:</span>
<span class="line">            logger.warning(&quot;CeWL called without URL parameter&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;URL parameter is required&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        command = f&quot;cewl -d {depth} -m {min_word_length} {url}&quot;</span>
<span class="line">        </span>
<span class="line">        if output_file:</span>
<span class="line">            command += f&quot; -w {output_file}&quot;</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command += f&quot; {additional_args}&quot;</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in cewl endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/scrapy&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def scrapy():</span>
<span class="line">    &quot;&quot;&quot;Execute Scrapy web crawling framework.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        url = params.get(&quot;url&quot;, &quot;&quot;)</span>
<span class="line">        spider_name = params.get(&quot;spider_name&quot;, &quot;&quot;)</span>
<span class="line">        output_file = params.get(&quot;output_file&quot;, &quot;&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        if not url and not spider_name:</span>
<span class="line">            logger.warning(&quot;Scrapy called without URL or spider name parameter&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;URL or spider name parameter is required&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        if spider_name:</span>
<span class="line">            command = f&quot;scrapy crawl {spider_name}&quot;</span>
<span class="line">        else:</span>
<span class="line">            command = f&quot;scrapy shell {url}&quot;</span>
<span class="line">        </span>
<span class="line">        if output_file:</span>
<span class="line">            command += f&quot; -o {output_file}&quot;</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command += f&quot; {additional_args}&quot;</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in scrapy endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/gospider&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def gospider():</span>
<span class="line">    &quot;&quot;&quot;Execute GoSpider web crawling tool.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        url = params.get(&quot;url&quot;, &quot;&quot;)</span>
<span class="line">        threads = params.get(&quot;threads&quot;, &quot;10&quot;)</span>
<span class="line">        depth = params.get(&quot;depth&quot;, &quot;1&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        if not url:</span>
<span class="line">            logger.warning(&quot;GoSpider called without URL parameter&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;URL parameter is required&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        command = f&quot;gospider -s {url} -t {threads} -d {depth}&quot;</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command += f&quot; {additional_args}&quot;</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in gospider endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/linkfinder&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def linkfinder():</span>
<span class="line">    &quot;&quot;&quot;Execute LinkFinder JavaScript endpoint discovery tool.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        url = params.get(&quot;url&quot;, &quot;&quot;)</span>
<span class="line">        file_path = params.get(&quot;file_path&quot;, &quot;&quot;)</span>
<span class="line">        output_file = params.get(&quot;output_file&quot;, &quot;&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        if not url and not file_path:</span>
<span class="line">            logger.warning(&quot;LinkFinder called without URL or file path parameter&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;URL or file path parameter is required&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        if url:</span>
<span class="line">            command = f&quot;python3 -m linkfinder -i {url}&quot;</span>
<span class="line">        else:</span>
<span class="line">            command = f&quot;python3 -m linkfinder -i {file_path}&quot;</span>
<span class="line">        </span>
<span class="line">        if output_file:</span>
<span class="line">            command += f&quot; -o {output_file}&quot;</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command += f&quot; {additional_args}&quot;</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in linkfinder endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/js_scan&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def js_scan():</span>
<span class="line">    &quot;&quot;&quot;Execute JS-Scan JavaScript analysis tool.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        url = params.get(&quot;url&quot;, &quot;&quot;)</span>
<span class="line">        file_path = params.get(&quot;file_path&quot;, &quot;&quot;)</span>
<span class="line">        output_dir = params.get(&quot;output_dir&quot;, &quot;&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        if not url and not file_path:</span>
<span class="line">            logger.warning(&quot;JS-Scan called without URL or file path parameter&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;URL or file path parameter is required&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        if url:</span>
<span class="line">            command = f&quot;js-scan -u {url}&quot;</span>
<span class="line">        else:</span>
<span class="line">            command = f&quot;js-scan -f {file_path}&quot;</span>
<span class="line">        </span>
<span class="line">        if output_dir:</span>
<span class="line">            command += f&quot; -o {output_dir}&quot;</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command += f&quot; {additional_args}&quot;</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in js_scan endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/secretfinder&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def secretfinder():</span>
<span class="line">    &quot;&quot;&quot;Execute SecretFinder secret discovery tool.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        url = params.get(&quot;url&quot;, &quot;&quot;)</span>
<span class="line">        file_path = params.get(&quot;file_path&quot;, &quot;&quot;)</span>
<span class="line">        output_file = params.get(&quot;output_file&quot;, &quot;&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        if not url and not file_path:</span>
<span class="line">            logger.warning(&quot;SecretFinder called without URL or file path parameter&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;URL or file path parameter is required&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        if url:</span>
<span class="line">            command = f&quot;secretfinder -i {url}&quot;</span>
<span class="line">        else:</span>
<span class="line">            command = f&quot;secretfinder -i {file_path}&quot;</span>
<span class="line">        </span>
<span class="line">        if output_file:</span>
<span class="line">            command += f&quot; -o {output_file}&quot;</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command += f&quot; {additional_args}&quot;</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in secretfinder endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/hakrawler&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def hakrawler():</span>
<span class="line">    &quot;&quot;&quot;Execute Hakrawler web crawling tool.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        url = params.get(&quot;url&quot;, &quot;&quot;)</span>
<span class="line">        depth = params.get(&quot;depth&quot;, &quot;2&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        if not url:</span>
<span class="line">            logger.warning(&quot;Hakrawler called without URL parameter&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;URL parameter is required&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        command = f&quot;hakrawler -url {url} -depth {depth}&quot;</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command += f&quot; {additional_args}&quot;</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in hakrawler endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/crawley&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def crawley():</span>
<span class="line">    &quot;&quot;&quot;Execute Crawley web crawling tool.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        url = params.get(&quot;url&quot;, &quot;&quot;)</span>
<span class="line">        output_file = params.get(&quot;output_file&quot;, &quot;&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        if not url:</span>
<span class="line">            logger.warning(&quot;Crawley called without URL parameter&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;URL parameter is required&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        command = f&quot;crawley {url}&quot;</span>
<span class="line">        </span>
<span class="line">        if output_file:</span>
<span class="line">            command += f&quot; -o {output_file}&quot;</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command += f&quot; {additional_args}&quot;</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in crawley endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/photon&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def photon():</span>
<span class="line">    &quot;&quot;&quot;Execute Photon web crawling tool.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        url = params.get(&quot;url&quot;, &quot;&quot;)</span>
<span class="line">        threads = params.get(&quot;threads&quot;, &quot;10&quot;)</span>
<span class="line">        delay = params.get(&quot;delay&quot;, &quot;0&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        if not url:</span>
<span class="line">            logger.warning(&quot;Photon called without URL parameter&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;URL parameter is required&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        command = f&quot;photon -u {url} -t {threads} -d {delay}&quot;</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command += f&quot; {additional_args}&quot;</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in photon endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line"># Network Analysis Tools</span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/netcat&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def netcat():</span>
<span class="line">    &quot;&quot;&quot;Execute Netcat network utility tool.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        target = params.get(&quot;target&quot;, &quot;&quot;)</span>
<span class="line">        port = params.get(&quot;port&quot;, &quot;&quot;)</span>
<span class="line">        listen = params.get(&quot;listen&quot;, False)</span>
<span class="line">        command = params.get(&quot;command&quot;, &quot;&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        if not target and not listen:</span>
<span class="line">            logger.warning(&quot;Netcat called without target or listen parameter&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;Target or listen parameter is required&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        if listen:</span>
<span class="line">            nc_command = &quot;nc -lvp&quot;</span>
<span class="line">            if port:</span>
<span class="line">                nc_command += f&quot; {port}&quot;</span>
<span class="line">        else:</span>
<span class="line">            nc_command = f&quot;nc {target}&quot;</span>
<span class="line">            if port:</span>
<span class="line">                nc_command += f&quot; {port}&quot;</span>
<span class="line">        </span>
<span class="line">        if command:</span>
<span class="line">            nc_command += f&quot; -e {command}&quot;</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            nc_command += f&quot; {additional_args}&quot;</span>
<span class="line">        </span>
<span class="line">        result = execute_command(nc_command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in netcat endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/traceroute&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def traceroute():</span>
<span class="line">    &quot;&quot;&quot;Execute Traceroute network diagnostic tool.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        target = params.get(&quot;target&quot;, &quot;&quot;)</span>
<span class="line">        max_hops = params.get(&quot;max_hops&quot;, &quot;30&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        if not target:</span>
<span class="line">            logger.warning(&quot;Traceroute called without target parameter&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;Target parameter is required&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        command = f&quot;traceroute -m {max_hops} {target}&quot;</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command += f&quot; {additional_args}&quot;</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in traceroute endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/tcpdump&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def tcpdump():</span>
<span class="line">    &quot;&quot;&quot;Execute Tcpdump network packet analyzer.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        interface = params.get(&quot;interface&quot;, &quot;any&quot;)</span>
<span class="line">        count = params.get(&quot;count&quot;, &quot;100&quot;)</span>
<span class="line">        filter_expression = params.get(&quot;filter&quot;, &quot;&quot;)</span>
<span class="line">        output_file = params.get(&quot;output_file&quot;, &quot;&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        command = &quot;tcpdump&quot;</span>
<span class="line">        </span>
<span class="line">        if interface:</span>
<span class="line">            command += f&quot; -i {interface}&quot;</span>
<span class="line">        </span>
<span class="line">        if count:</span>
<span class="line">            command += f&quot; -c {count}&quot;</span>
<span class="line">        </span>
<span class="line">        if filter_expression:</span>
<span class="line">            command += f&quot; {filter_expression}&quot;</span>
<span class="line">        </span>
<span class="line">        if output_file:</span>
<span class="line">            command += f&quot; -w {output_file}&quot;</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command += f&quot; {additional_args}&quot;</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in tcpdump endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/socat&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def socat():</span>
<span class="line">    &quot;&quot;&quot;Execute Socat multipurpose relay tool.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        source = params.get(&quot;source&quot;, &quot;&quot;)</span>
<span class="line">        destination = params.get(&quot;destination&quot;, &quot;&quot;)</span>
<span class="line">        options = params.get(&quot;options&quot;, &quot;&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        if not source or not destination:</span>
<span class="line">            logger.warning(&quot;Socat called without source or destination parameter&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;Source and destination parameters are required&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        command = f&quot;socat {source} {destination}&quot;</span>
<span class="line">        </span>
<span class="line">        if options:</span>
<span class="line">            command += f&quot; {options}&quot;</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command += f&quot; {additional_args}&quot;</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in socat endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/wireshark&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def wireshark():</span>
<span class="line">    &quot;&quot;&quot;Execute Wireshark network protocol analyzer.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        interface = params.get(&quot;interface&quot;, &quot;any&quot;)</span>
<span class="line">        capture_filter = params.get(&quot;capture_filter&quot;, &quot;&quot;)</span>
<span class="line">        output_file = params.get(&quot;output_file&quot;, &quot;&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        # Wireshark 通常通过 tshark 命令行工具进行数据包捕获</span>
<span class="line">        command = &quot;tshark&quot;</span>
<span class="line">        </span>
<span class="line">        if interface:</span>
<span class="line">            command += f&quot; -i {interface}&quot;</span>
<span class="line">        </span>
<span class="line">        if capture_filter:</span>
<span class="line">            command += f&quot; -f \\&quot;{capture_filter}\\&quot;&quot;</span>
<span class="line">        </span>
<span class="line">        if output_file:</span>
<span class="line">            command += f&quot; -w {output_file}&quot;</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command += f&quot; {additional_args}&quot;</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in wireshark endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line"># Vulnerability Scanning Tools</span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/nmap_nse&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def nmap_nse():</span>
<span class="line">    &quot;&quot;&quot;Execute Nmap with NSE (Nmap Scripting Engine) scripts.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        target = params.get(&quot;target&quot;, &quot;&quot;)</span>
<span class="line">        script = params.get(&quot;script&quot;, &quot;&quot;)</span>
<span class="line">        script_category = params.get(&quot;script_category&quot;, &quot;&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        if not target:</span>
<span class="line">            logger.warning(&quot;Nmap NSE called without target parameter&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;Target parameter is required&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        command = f&quot;nmap --script&quot;</span>
<span class="line">        </span>
<span class="line">        if script:</span>
<span class="line">            command += f&quot; {script}&quot;</span>
<span class="line">        elif script_category:</span>
<span class="line">            command += f&quot; {script_category}&quot;</span>
<span class="line">        else:</span>
<span class="line">            command += &quot; default&quot;</span>
<span class="line">        </span>
<span class="line">        command += f&quot; {target}&quot;</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command += f&quot; {additional_args}&quot;</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in nmap_nse endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/vulners&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def vulners():</span>
<span class="line">    &quot;&quot;&quot;Execute Vulners vulnerability scanner.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        target = params.get(&quot;target&quot;, &quot;&quot;)</span>
<span class="line">        port = params.get(&quot;port&quot;, &quot;&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        if not target:</span>
<span class="line">            logger.warning(&quot;Vulners called without target parameter&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;Target parameter is required&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        command = f&quot;nmap --script vulners&quot;</span>
<span class="line">        </span>
<span class="line">        if port:</span>
<span class="line">            command += f&quot; -p {port}&quot;</span>
<span class="line">        </span>
<span class="line">        command += f&quot; {target}&quot;</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command += f&quot; {additional_args}&quot;</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in vulners endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/sn1per&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def sn1per():</span>
<span class="line">    &quot;&quot;&quot;Execute Sn1per automated penetration testing tool.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        target = params.get(&quot;target&quot;, &quot;&quot;)</span>
<span class="line">        mode = params.get(&quot;mode&quot;, &quot;recon&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        if not target:</span>
<span class="line">            logger.warning(&quot;Sn1per called without target parameter&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;Target parameter is required&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        command = f&quot;sniper -t {target} -m {mode}&quot;</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command += f&quot; {additional_args}&quot;</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in sn1per endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/lazyrecon&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def lazyrecon():</span>
<span class="line">    &quot;&quot;&quot;Execute LazyRecon automated reconnaissance tool.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        target = params.get(&quot;target&quot;, &quot;&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        if not target:</span>
<span class="line">            logger.warning(&quot;LazyRecon called without target parameter&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;Target parameter is required&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        command = f&quot;lazyrecon {target}&quot;</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command += f&quot; {additional_args}&quot;</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in lazyrecon endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line"># Password Analysis Tools</span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/crunch&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def crunch():</span>
<span class="line">    &quot;&quot;&quot;Execute Crunch wordlist generator.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        min_length = params.get(&quot;min_length&quot;, &quot;1&quot;)</span>
<span class="line">        max_length = params.get(&quot;max_length&quot;, &quot;8&quot;)</span>
<span class="line">        charset = params.get(&quot;charset&quot;, &quot;&quot;)</span>
<span class="line">        output_file = params.get(&quot;output_file&quot;, &quot;&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        if not min_length or not max_length:</span>
<span class="line">            logger.warning(&quot;Crunch called without min/max length parameters&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;Min and max length parameters are required&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        command = f&quot;crunch {min_length} {max_length}&quot;</span>
<span class="line">        </span>
<span class="line">        if charset:</span>
<span class="line">            command += f&quot; {charset}&quot;</span>
<span class="line">        </span>
<span class="line">        if output_file:</span>
<span class="line">            command += f&quot; -o {output_file}&quot;</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command += f&quot; {additional_args}&quot;</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in crunch endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/johnny&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def johnny():</span>
<span class="line">    &quot;&quot;&quot;Execute Johnny GUI for John the Ripper.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        hash_file = params.get(&quot;hash_file&quot;, &quot;&quot;)</span>
<span class="line">        wordlist = params.get(&quot;wordlist&quot;, &quot;&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        if not hash_file:</span>
<span class="line">            logger.warning(&quot;Johnny called without hash file parameter&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;Hash file parameter is required&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        command = f&quot;johnny {hash_file}&quot;</span>
<span class="line">        </span>
<span class="line">        if wordlist:</span>
<span class="line">            command += f&quot; --wordlist={wordlist}&quot;</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command += f&quot; {additional_args}&quot;</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in johnny endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/hash_identifier&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def hash_identifier():</span>
<span class="line">    &quot;&quot;&quot;Execute Hash-Identifier hash type detection tool.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        hash_value = params.get(&quot;hash&quot;, &quot;&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        if not hash_value:</span>
<span class="line">            logger.warning(&quot;Hash-Identifier called without hash parameter&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;Hash parameter is required&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        command = f&quot;hashid {hash_value}&quot;</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command += f&quot; {additional_args}&quot;</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in hash_identifier endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line"># Reverse Engineering Tools</span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/ghidra&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def ghidra():</span>
<span class="line">    &quot;&quot;&quot;Execute Ghidra reverse engineering framework.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        file_path = params.get(&quot;file_path&quot;, &quot;&quot;)</span>
<span class="line">        project_path = params.get(&quot;project_path&quot;, &quot;&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        if not file_path:</span>
<span class="line">            logger.warning(&quot;Ghidra called without file path parameter&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;File path parameter is required&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        command = f&quot;ghidra&quot;</span>
<span class="line">        </span>
<span class="line">        if file_path:</span>
<span class="line">            command += f&quot; {file_path}&quot;</span>
<span class="line">        </span>
<span class="line">        if project_path:</span>
<span class="line">            command += f&quot; -import {project_path}&quot;</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command += f&quot; {additional_args}&quot;</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in ghidra endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/ollydbg&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def ollydbg():</span>
<span class="line">    &quot;&quot;&quot;Execute OllyDbg debugger (Windows).&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        file_path = params.get(&quot;file_path&quot;, &quot;&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        if not file_path:</span>
<span class="line">            logger.warning(&quot;OllyDbg called without file path parameter&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;File path parameter is required&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        command = f&quot;ollydbg {file_path}&quot;</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command += f&quot; {additional_args}&quot;</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in ollydbg endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/gdb&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def gdb():</span>
<span class="line">    &quot;&quot;&quot;Execute GDB (GNU Debugger).&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        file_path = params.get(&quot;file_path&quot;, &quot;&quot;)</span>
<span class="line">        command = params.get(&quot;command&quot;, &quot;&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        if not file_path:</span>
<span class="line">            logger.warning(&quot;GDB called without file path parameter&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;File path parameter is required&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        gdb_command = f&quot;gdb {file_path}&quot;</span>
<span class="line">        </span>
<span class="line">        if command:</span>
<span class="line">            gdb_command += f&quot; -ex \\&quot;{command}\\&quot;&quot;</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            gdb_command += f&quot; {additional_args}&quot;</span>
<span class="line">        </span>
<span class="line">        result = execute_command(gdb_command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in gdb endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/wordlists&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def wordlists():</span>
<span class="line">    &quot;&quot;&quot;Manage and manipulate wordlists.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        action = params.get(&quot;action&quot;, &quot;list&quot;)  # list, search, combine, filter</span>
<span class="line">        wordlist_path = params.get(&quot;wordlist_path&quot;, &quot;&quot;)</span>
<span class="line">        search_term = params.get(&quot;search_term&quot;, &quot;&quot;)</span>
<span class="line">        output_file = params.get(&quot;output_file&quot;, &quot;&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        if action == &quot;list&quot;:</span>
<span class="line">            # List available wordlists in common directories</span>
<span class="line">            command = &quot;find /usr/share/wordlists -type f -name \\&quot;*.txt\\&quot; | head -20&quot;</span>
<span class="line">        elif action == &quot;search&quot;:</span>
<span class="line">            if not wordlist_path or not search_term:</span>
<span class="line">                return jsonify({</span>
<span class="line">                    &quot;error&quot;: &quot;Wordlist path and search term are required for search action&quot;</span>
<span class="line">                }), 400</span>
<span class="line">            command = f&quot;grep -i \\&quot;{search_term}\\&quot; {wordlist_path}&quot;</span>
<span class="line">        elif action == &quot;combine&quot;:</span>
<span class="line">            if not wordlist_path:</span>
<span class="line">                return jsonify({</span>
<span class="line">                    &quot;error&quot;: &quot;Wordlist path is required for combine action&quot;</span>
<span class="line">                }), 400</span>
<span class="line">            # Combine multiple wordlists (comma-separated)</span>
<span class="line">            wordlists = wordlist_path.split(&quot;,&quot;)</span>
<span class="line">            command = f&quot;cat {&#39; &#39;.join(wordlists)}&quot;</span>
<span class="line">            if output_file:</span>
<span class="line">                command += f&quot; | sort -u &gt; {output_file}&quot;</span>
<span class="line">            else:</span>
<span class="line">                command += &quot; | sort -u&quot;</span>
<span class="line">        elif action == &quot;filter&quot;:</span>
<span class="line">            if not wordlist_path:</span>
<span class="line">                return jsonify({</span>
<span class="line">                    &quot;error&quot;: &quot;Wordlist path is required for filter action&quot;</span>
<span class="line">                }), 400</span>
<span class="line">            # Filter wordlist by length or pattern</span>
<span class="line">            min_length = params.get(&quot;min_length&quot;, &quot;&quot;)</span>
<span class="line">            max_length = params.get(&quot;max_length&quot;, &quot;&quot;)</span>
<span class="line">            pattern = params.get(&quot;pattern&quot;, &quot;&quot;)</span>
<span class="line">            </span>
<span class="line">            command = f&quot;cat {wordlist_path}&quot;</span>
<span class="line">            if min_length:</span>
<span class="line">                command += f&quot; | awk &#39;length($0) &gt;= {min_length}&#39;&quot;</span>
<span class="line">            if max_length:</span>
<span class="line">                command += f&quot; | awk &#39;length($0) &lt;= {max_length}&#39;&quot;</span>
<span class="line">            if pattern:</span>
<span class="line">                command += f&quot; | grep \\&quot;{pattern}\\&quot;&quot;</span>
<span class="line">            if output_file:</span>
<span class="line">                command += f&quot; &gt; {output_file}&quot;</span>
<span class="line">        else:</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;Invalid action. Supported actions: list, search, combine, filter&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command += f&quot; {additional_args}&quot;</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in wordlists endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line"># Other Security Tools</span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/exploitdb&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def exploitdb():</span>
<span class="line">    &quot;&quot;&quot;Execute ExploitDB search tool.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        search_term = params.get(&quot;search_term&quot;, &quot;&quot;)</span>
<span class="line">        platform = params.get(&quot;platform&quot;, &quot;&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        if not search_term:</span>
<span class="line">            logger.warning(&quot;ExploitDB called without search term parameter&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;Search term parameter is required&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        command = f&quot;searchsploit {search_term}&quot;</span>
<span class="line">        </span>
<span class="line">        if platform:</span>
<span class="line">            command += f&quot; -p {platform}&quot;</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command += f&quot; {additional_args}&quot;</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in exploitdb endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/mobsf&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def mobsf():</span>
<span class="line">    &quot;&quot;&quot;Execute MobSF (Mobile Security Framework).&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        file_path = params.get(&quot;file_path&quot;, &quot;&quot;)</span>
<span class="line">        platform = params.get(&quot;platform&quot;, &quot;android&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        if not file_path:</span>
<span class="line">            logger.warning(&quot;MobSF called without file path parameter&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;File path parameter is required&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        command = f&quot;mobsf&quot;</span>
<span class="line">        </span>
<span class="line">        if file_path:</span>
<span class="line">            command += f&quot; {file_path}&quot;</span>
<span class="line">        </span>
<span class="line">        if platform:</span>
<span class="line">            command += f&quot; --platform {platform}&quot;</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command += f&quot; {additional_args}&quot;</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in mobsf endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/apktool&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def apktool():</span>
<span class="line">    &quot;&quot;&quot;Execute APKTool Android application analysis tool.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        apk_file = params.get(&quot;apk_file&quot;, &quot;&quot;)</span>
<span class="line">        output_dir = params.get(&quot;output_dir&quot;, &quot;&quot;)</span>
<span class="line">        decode = params.get(&quot;decode&quot;, True)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        if not apk_file:</span>
<span class="line">            logger.warning(&quot;APKTool called without APK file parameter&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;APK file parameter is required&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        if decode:</span>
<span class="line">            command = f&quot;apktool d {apk_file}&quot;</span>
<span class="line">        else:</span>
<span class="line">            command = f&quot;apktool b {apk_file}&quot;</span>
<span class="line">        </span>
<span class="line">        if output_dir:</span>
<span class="line">            command += f&quot; -o {output_dir}&quot;</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command += f&quot; {additional_args}&quot;</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in apktool endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/pacu&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def pacu():</span>
<span class="line">    &quot;&quot;&quot;Execute Pacu AWS penetration testing tool.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        session_name = params.get(&quot;session_name&quot;, &quot;&quot;)</span>
<span class="line">        module = params.get(&quot;module&quot;, &quot;&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        command = &quot;pacu&quot;</span>
<span class="line">        </span>
<span class="line">        if session_name:</span>
<span class="line">            command += f&quot; --session {session_name}&quot;</span>
<span class="line">        </span>
<span class="line">        if module:</span>
<span class="line">            command += f&quot; --module {module}&quot;</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command += f&quot; {additional_args}&quot;</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in pacu endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/scout_suite&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def scout_suite():</span>
<span class="line">    &quot;&quot;&quot;Execute Scout Suite multi-cloud security auditing tool.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        provider = params.get(&quot;provider&quot;, &quot;aws&quot;)</span>
<span class="line">        access_key = params.get(&quot;access_key&quot;, &quot;&quot;)</span>
<span class="line">        secret_key = params.get(&quot;secret_key&quot;, &quot;&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        command = f&quot;scout {provider}&quot;</span>
<span class="line">        </span>
<span class="line">        if access_key:</span>
<span class="line">            command += f&quot; --access-key {access_key}&quot;</span>
<span class="line">        </span>
<span class="line">        if secret_key:</span>
<span class="line">            command += f&quot; --secret-key {secret_key}&quot;</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command += f&quot; {additional_args}&quot;</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in scout_suite endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/cloudsploit&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def cloudsploit():</span>
<span class="line">    &quot;&quot;&quot;Execute CloudSploit cloud security scanning tool.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        provider = params.get(&quot;provider&quot;, &quot;aws&quot;)</span>
<span class="line">        scan_type = params.get(&quot;scan_type&quot;, &quot;&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        command = f&quot;cloudsploit --provider {provider}&quot;</span>
<span class="line">        </span>
<span class="line">        if scan_type:</span>
<span class="line">            command += f&quot; --scan {scan_type}&quot;</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command += f&quot; {additional_args}&quot;</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in cloudsploit endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/firmwalker&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def firmwalker():</span>
<span class="line">    &quot;&quot;&quot;Execute Firmwalker firmware analysis tool.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        firmware_path = params.get(&quot;firmware_path&quot;, &quot;&quot;)</span>
<span class="line">        output_file = params.get(&quot;output_file&quot;, &quot;&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        if not firmware_path:</span>
<span class="line">            logger.warning(&quot;Firmwalker called without firmware path parameter&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;Firmware path parameter is required&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        command = f&quot;firmwalker {firmware_path}&quot;</span>
<span class="line">        </span>
<span class="line">        if output_file:</span>
<span class="line">            command += f&quot; -o {output_file}&quot;</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command += f&quot; {additional_args}&quot;</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in firmwalker endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/iotseeker&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def iotseeker():</span>
<span class="line">    &quot;&quot;&quot;Execute IoTSeeker IoT device security scanner.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        target = params.get(&quot;target&quot;, &quot;&quot;)</span>
<span class="line">        port = params.get(&quot;port&quot;, &quot;&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        if not target:</span>
<span class="line">            logger.warning(&quot;IoTSeeker called without target parameter&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;Target parameter is required&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        command = f&quot;iotseeker {target}&quot;</span>
<span class="line">        </span>
<span class="line">        if port:</span>
<span class="line">            command += f&quot; -p {port}&quot;</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command += f&quot; {additional_args}&quot;</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in iotseeker endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line"># Penetration Testing Report Generation Tools</span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/dradis&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def dradis():</span>
<span class="line">    &quot;&quot;&quot;Execute Dradis penetration testing report generation tool.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        project_name = params.get(&quot;project_name&quot;, &quot;&quot;)</span>
<span class="line">        template = params.get(&quot;template&quot;, &quot;default&quot;)</span>
<span class="line">        output_format = params.get(&quot;output_format&quot;, &quot;pdf&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        if not project_name:</span>
<span class="line">            logger.warning(&quot;Dradis called without project name parameter&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;Project name parameter is required&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        command = f&quot;dradis --project {project_name}&quot;</span>
<span class="line">        </span>
<span class="line">        if template != &quot;default&quot;:</span>
<span class="line">            command += f&quot; --template {template}&quot;</span>
<span class="line">        </span>
<span class="line">        if output_format != &quot;pdf&quot;:</span>
<span class="line">            command += f&quot; --format {output_format}&quot;</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command += f&quot; {additional_args}&quot;</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in dradis endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/serpico&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def serpico():</span>
<span class="line">    &quot;&quot;&quot;Execute Serpico penetration testing report generation tool.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        template = params.get(&quot;template&quot;, &quot;default&quot;)</span>
<span class="line">        findings_file = params.get(&quot;findings_file&quot;, &quot;&quot;)</span>
<span class="line">        output_file = params.get(&quot;output_file&quot;, &quot;&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        if not template:</span>
<span class="line">            logger.warning(&quot;Serpico called without template parameter&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;Template parameter is required&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        command = f&quot;serpico --template {template}&quot;</span>
<span class="line">        </span>
<span class="line">        if findings_file:</span>
<span class="line">            command += f&quot; --findings {findings_file}&quot;</span>
<span class="line">        </span>
<span class="line">        if output_file:</span>
<span class="line">            command += f&quot; --output {output_file}&quot;</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command += f&quot; {additional_args}&quot;</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in serpico endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/faraday&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def faraday():</span>
<span class="line">    &quot;&quot;&quot;Execute Faraday collaborative penetration testing report tool.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        workspace = params.get(&quot;workspace&quot;, &quot;&quot;)</span>
<span class="line">        template = params.get(&quot;template&quot;, &quot;default&quot;)</span>
<span class="line">        output_format = params.get(&quot;output_format&quot;, &quot;html&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        if not workspace:</span>
<span class="line">            logger.warning(&quot;Faraday called without workspace parameter&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;Workspace parameter is required&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        command = f&quot;faraday --workspace {workspace}&quot;</span>
<span class="line">        </span>
<span class="line">        if template != &quot;default&quot;:</span>
<span class="line">            command += f&quot; --template {template}&quot;</span>
<span class="line">        </span>
<span class="line">        if output_format != &quot;html&quot;:</span>
<span class="line">            command += f&quot; --format {output_format}&quot;</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command += f&quot; {additional_args}&quot;</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in faraday endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/magictree&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def magictree():</span>
<span class="line">    &quot;&quot;&quot;Execute MagicTree penetration testing report generation tool.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        xml_file = params.get(&quot;xml_file&quot;, &quot;&quot;)</span>
<span class="line">        template = params.get(&quot;template&quot;, &quot;default&quot;)</span>
<span class="line">        output_file = params.get(&quot;output_file&quot;, &quot;&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        if not xml_file:</span>
<span class="line">            logger.warning(&quot;MagicTree called without XML file parameter&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;XML file parameter is required&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        command = f&quot;magictree --xml {xml_file}&quot;</span>
<span class="line">        </span>
<span class="line">        if template != &quot;default&quot;:</span>
<span class="line">            command += f&quot; --template {template}&quot;</span>
<span class="line">        </span>
<span class="line">        if output_file:</span>
<span class="line">            command += f&quot; --output {output_file}&quot;</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command += f&quot; {additional_args}&quot;</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in magictree endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/pipal&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def pipal():</span>
<span class="line">    &quot;&quot;&quot;Execute Pipal password analysis and report generation tool.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        password_file = params.get(&quot;password_file&quot;, &quot;&quot;)</span>
<span class="line">        analysis_type = params.get(&quot;analysis_type&quot;, &quot;basic&quot;)</span>
<span class="line">        output_file = params.get(&quot;output_file&quot;, &quot;&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        if not password_file:</span>
<span class="line">            logger.warning(&quot;Pipal called without password file parameter&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;Password file parameter is required&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        command = f&quot;pipal --file {password_file}&quot;</span>
<span class="line">        </span>
<span class="line">        if analysis_type != &quot;basic&quot;:</span>
<span class="line">            command += f&quot; --type {analysis_type}&quot;</span>
<span class="line">        </span>
<span class="line">        if output_file:</span>
<span class="line">            command += f&quot; --output {output_file}&quot;</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command += f&quot; {additional_args}&quot;</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in pipal endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/consolidated_report&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def consolidated_report():</span>
<span class="line">    &quot;&quot;&quot;Execute consolidated penetration testing report generation tool.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        tool_results = params.get(&quot;tool_results&quot;, [])</span>
<span class="line">        template = params.get(&quot;template&quot;, &quot;comprehensive&quot;)</span>
<span class="line">        output_format = params.get(&quot;output_format&quot;, &quot;pdf&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        if not tool_results:</span>
<span class="line">            logger.warning(&quot;Consolidated report called without tool results parameter&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;Tool results parameter is required&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        # Create a temporary file with tool results</span>
<span class="line">        import tempfile</span>
<span class="line">        with tempfile.NamedTemporaryFile(mode=&#39;w&#39;, suffix=&#39;.txt&#39;, delete=False) as f:</span>
<span class="line">            for result in tool_results:</span>
<span class="line">                f.write(f&quot;{result}\\n&quot;)</span>
<span class="line">            temp_file = f.name</span>
<span class="line">        </span>
<span class="line">        command = f&quot;consolidated_report --input {temp_file}&quot;</span>
<span class="line">        </span>
<span class="line">        if template != &quot;comprehensive&quot;:</span>
<span class="line">            command += f&quot; --template {template}&quot;</span>
<span class="line">        </span>
<span class="line">        if output_format != &quot;pdf&quot;:</span>
<span class="line">            command += f&quot; --format {output_format}&quot;</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command += f&quot; {additional_args}&quot;</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        </span>
<span class="line">        # Clean up temporary file</span>
<span class="line">        import os</span>
<span class="line">        os.unlink(temp_file)</span>
<span class="line">        </span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in consolidated_report endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/xsser&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def xsser():</span>
<span class="line">    &quot;&quot;&quot;Execute XSSer XSS vulnerability scanner.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        url = params.get(&quot;url&quot;, &quot;&quot;)</span>
<span class="line">        payload = params.get(&quot;payload&quot;, &quot;&quot;)</span>
<span class="line">        method = params.get(&quot;method&quot;, &quot;GET&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        if not url:</span>
<span class="line">            logger.warning(&quot;XSSer called without URL parameter&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;URL parameter is required&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        command = f&quot;xsser -u {url}&quot;</span>
<span class="line">        </span>
<span class="line">        if payload:</span>
<span class="line">            command += f&quot; --payload &#39;{payload}&#39;&quot;</span>
<span class="line">        </span>
<span class="line">        if method and method.upper() != &quot;GET&quot;:</span>
<span class="line">            command += f&quot; --method {method.upper()}&quot;</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command += f&quot; {additional_args}&quot;</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in xsser endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line">@app.route(&quot;/api/tools/autorecon&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def autorecon():</span>
<span class="line">    &quot;&quot;&quot;Execute AutoRecon automated reconnaissance tool.&quot;&quot;&quot;</span>
<span class="line">    try:</span>
<span class="line">        params = request.json</span>
<span class="line">        targets = params.get(&quot;targets&quot;, [])</span>
<span class="line">        target_file = params.get(&quot;target_file&quot;, &quot;&quot;)</span>
<span class="line">        ports = params.get(&quot;ports&quot;, &quot;&quot;)</span>
<span class="line">        max_scans = params.get(&quot;max_scans&quot;, &quot;50&quot;)</span>
<span class="line">        output_dir = params.get(&quot;output_dir&quot;, &quot;results&quot;)</span>
<span class="line">        additional_args = params.get(&quot;additional_args&quot;, &quot;&quot;)</span>
<span class="line">        </span>
<span class="line">        if not targets and not target_file:</span>
<span class="line">            logger.warning(&quot;AutoRecon called without targets or target file parameter&quot;)</span>
<span class="line">            return jsonify({</span>
<span class="line">                &quot;error&quot;: &quot;Targets or target file parameter is required&quot;</span>
<span class="line">            }), 400</span>
<span class="line">        </span>
<span class="line">        command = &quot;autorecon&quot;</span>
<span class="line">        </span>
<span class="line">        if target_file:</span>
<span class="line">            command += f&quot; -t {target_file}&quot;</span>
<span class="line">        elif targets:</span>
<span class="line">            # Convert list of targets to space-separated string</span>
<span class="line">            targets_str = &quot; &quot;.join(targets)</span>
<span class="line">            command += f&quot; {targets_str}&quot;</span>
<span class="line">        </span>
<span class="line">        if ports:</span>
<span class="line">            command += f&quot; -p {ports}&quot;</span>
<span class="line">        </span>
<span class="line">        if max_scans != &quot;50&quot;:</span>
<span class="line">            command += f&quot; -m {max_scans}&quot;</span>
<span class="line">        </span>
<span class="line">        if output_dir != &quot;results&quot;:</span>
<span class="line">            command += f&quot; -o {output_dir}&quot;</span>
<span class="line">        </span>
<span class="line">        if additional_args:</span>
<span class="line">            command += f&quot; {additional_args}&quot;</span>
<span class="line">        </span>
<span class="line">        result = execute_command(command)</span>
<span class="line">        return jsonify(result)</span>
<span class="line">    except Exception as e:</span>
<span class="line">        logger.error(f&quot;Error in autorecon endpoint: {str(e)}&quot;)</span>
<span class="line">        logger.error(traceback.format_exc())</span>
<span class="line">        return jsonify({</span>
<span class="line">            &quot;error&quot;: f&quot;Server error: {str(e)}&quot;</span>
<span class="line">        }), 500</span>
<span class="line"></span>
<span class="line"># Health check endpoint</span>
<span class="line">@app.route(&quot;/health&quot;, methods=[&quot;GET&quot;])</span>
<span class="line">def health_check():</span>
<span class="line">    &quot;&quot;&quot;Health check endpoint.&quot;&quot;&quot;</span>
<span class="line">    # Check if essential tools are installed</span>
<span class="line">    essential_tools = [</span>
<span class="line">        &quot;nmap&quot;, &quot;gobuster&quot;, &quot;dirb&quot;, &quot;nikto&quot;, &quot;sqlmap&quot;, &quot;metasploit&quot;, &quot;wpscan&quot;, &quot;enum4linux&quot;,</span>
<span class="line">        &quot;masscan&quot;, &quot;zmap&quot;, &quot;unicornscan&quot;, &quot;netdiscover&quot;, &quot;naabu&quot;, &quot;rustscan&quot;, &quot;subfinder&quot;,</span>
<span class="line">        &quot;amass&quot;, &quot;dnsrecon&quot;, &quot;dnsenum&quot;, &quot;fierce&quot;, &quot;sublist3r&quot;, &quot;findomain&quot;, &quot;whois&quot;, &quot;whatweb&quot;, &quot;wafw00f&quot;, &quot;dirsearch&quot;,</span>
<span class="line">        &quot;feroxbuster&quot;, &quot;katana&quot;, &quot;meg&quot;, &quot;arjun&quot;, &quot;paramspider&quot;, &quot;waybackurls&quot;, &quot;gau&quot;, &quot;nuclei&quot;,</span>
<span class="line">        &quot;openvas&quot;, &quot;vulmap&quot;, &quot;lynis&quot;, &quot;chkrootkit&quot;, &quot;rkhunter&quot;, &quot;clamav&quot;, &quot;joomscan&quot;, &quot;droopescan&quot;,</span>
<span class="line">        &quot;cmsmap&quot;, &quot;wapiti&quot;, &quot;arachni&quot;, &quot;netsparker&quot;, &quot;skipfish&quot;, &quot;hydra&quot;, &quot;john&quot;, &quot;hashcat&quot;,</span>
<span class="line">        &quot;medusa&quot;, &quot;patator&quot;, &quot;crowbar&quot;, &quot;aircrack&quot;, &quot;reaver&quot;, &quot;wifite&quot;, &quot;wifiphisher&quot;, &quot;beef&quot;,</span>
<span class="line">        &quot;empire&quot;, &quot;set&quot;, &quot;gophish&quot;, &quot;mimikatz&quot;, &quot;powersploit&quot;, &quot;psexec&quot;, &quot;winexe&quot;, &quot;ffuf&quot;,</span>
<span class="line">        &quot;wfuzz&quot;, &quot;cewl&quot;, &quot;scrapy&quot;, &quot;gospider&quot;, &quot;linkfinder&quot;, &quot;js_scan&quot;, &quot;secretfinder&quot;, &quot;hakrawler&quot;,</span>
<span class="line">        &quot;crawley&quot;, &quot;photon&quot;, &quot;netcat&quot;, &quot;traceroute&quot;, &quot;tcpdump&quot;, &quot;wireshark&quot;, &quot;nmap_nse&quot;, &quot;vulners&quot;,</span>
<span class="line">        &quot;sn1per&quot;, &quot;lazyrecon&quot;, &quot;crunch&quot;, &quot;johnny&quot;, &quot;hash_identifier&quot;, &quot;ghidra&quot;, &quot;ollydbg&quot;, &quot;gdb&quot;,</span>
<span class="line">        &quot;exploitdb&quot;, &quot;mobsf&quot;, &quot;apktool&quot;, &quot;pacu&quot;, &quot;scout_suite&quot;, &quot;cloudsploit&quot;, &quot;firmwalker&quot;, &quot;iotseeker&quot;,</span>
<span class="line">        &quot;dradis&quot;, &quot;serpico&quot;, &quot;faraday&quot;, &quot;magictree&quot;, &quot;pipal&quot;, &quot;consolidated_report&quot;, &quot;xsser&quot;, &quot;autorecon&quot;, &quot;wordlists&quot;, &quot;socat&quot;</span>
<span class="line">    ]</span>
<span class="line">    tools_status = {}</span>
<span class="line">    </span>
<span class="line">    for tool in essential_tools:</span>
<span class="line">        try:</span>
<span class="line">            result = execute_command(f&quot;which {tool}&quot;)</span>
<span class="line">            tools_status[tool] = result[&quot;success&quot;]</span>
<span class="line">        except:</span>
<span class="line">            tools_status[tool] = False</span>
<span class="line">    </span>
<span class="line">    all_essential_tools_available = all(tools_status.values())</span>
<span class="line">    </span>
<span class="line">    # Categorize tools by type for better organization</span>
<span class="line">    tool_categories = {</span>
<span class="line">        &quot;network_scanners&quot;: [&quot;nmap&quot;, &quot;masscan&quot;, &quot;zmap&quot;, &quot;unicornscan&quot;, &quot;netdiscover&quot;, &quot;naabu&quot;, &quot;rustscan&quot;, &quot;netcat&quot;, &quot;traceroute&quot;, &quot;tcpdump&quot;, &quot;wireshark&quot;, &quot;socat&quot;],</span>
<span class="line">        &quot;web_scanners&quot;: [&quot;gobuster&quot;, &quot;dirb&quot;, &quot;nikto&quot;, &quot;wpscan&quot;, &quot;whatweb&quot;, &quot;wafw00f&quot;, &quot;dirsearch&quot;, &quot;feroxbuster&quot;, &quot;katana&quot;, &quot;meg&quot;, &quot;arjun&quot;, &quot;paramspider&quot;, &quot;waybackurls&quot;, &quot;gau&quot;, &quot;nuclei&quot;, &quot;vulmap&quot;, &quot;joomscan&quot;, &quot;droopescan&quot;, &quot;cmsmap&quot;, &quot;wapiti&quot;, &quot;arachni&quot;, &quot;skipfish&quot;, &quot;netsparker&quot;, &quot;ffuf&quot;, &quot;wfuzz&quot;, &quot;xsser&quot;],</span>
<span class="line">        &quot;enumeration_tools&quot;: [&quot;enum4linux&quot;, &quot;subfinder&quot;, &quot;amass&quot;, &quot;dnsrecon&quot;, &quot;dnsenum&quot;, &quot;fierce&quot;, &quot;sublist3r&quot;, &quot;findomain&quot;, &quot;whois&quot;, &quot;autorecon&quot;, &quot;lazyrecon&quot;, &quot;sn1per&quot;],</span>
<span class="line">        &quot;dns_analysis&quot;: [&quot;dnsrecon&quot;, &quot;dnsenum&quot;, &quot;fierce&quot;],</span>
<span class="line">        &quot;web_crawlers&quot;: [&quot;scrapy&quot;, &quot;gospider&quot;, &quot;linkfinder&quot;, &quot;js_scan&quot;, &quot;secretfinder&quot;, &quot;hakrawler&quot;, &quot;crawley&quot;, &quot;photon&quot;, &quot;cewl&quot;],</span>
<span class="line">        &quot;vulnerability_scanners&quot;: [&quot;openvas&quot;, &quot;nmap_nse&quot;, &quot;vulners&quot;, &quot;vulmap&quot;],</span>
<span class="line">        &quot;security_assessment&quot;: [&quot;lynis&quot;, &quot;chkrootkit&quot;, &quot;rkhunter&quot;, &quot;clamav&quot;],</span>
<span class="line">        &quot;password_attackers&quot;: [&quot;hydra&quot;, &quot;john&quot;, &quot;hashcat&quot;, &quot;medusa&quot;, &quot;patator&quot;, &quot;crowbar&quot;, &quot;crunch&quot;, &quot;johnny&quot;, &quot;hash_identifier&quot;, &quot;wordlists&quot;],</span>
<span class="line">        &quot;wireless_tools&quot;: [&quot;aircrack&quot;, &quot;reaver&quot;, &quot;wifite&quot;, &quot;wifiphisher&quot;],</span>
<span class="line">        &quot;social_engineering&quot;: [&quot;beef&quot;, &quot;empire&quot;, &quot;set&quot;, &quot;gophish&quot;],</span>
<span class="line">        &quot;post_exploitation&quot;: [&quot;mimikatz&quot;, &quot;powersploit&quot;, &quot;psexec&quot;, &quot;winexe&quot;],</span>
<span class="line">        &quot;reverse_engineering&quot;: [&quot;ghidra&quot;, &quot;ollydbg&quot;, &quot;gdb&quot;],</span>
<span class="line">        &quot;exploit_frameworks&quot;: [&quot;metasploit&quot;, &quot;exploitdb&quot;],</span>
<span class="line">        &quot;mobile_security&quot;: [&quot;mobsf&quot;, &quot;apktool&quot;],</span>
<span class="line">        &quot;cloud_security&quot;: [&quot;pacu&quot;, &quot;scout_suite&quot;, &quot;cloudsploit&quot;],</span>
<span class="line">        &quot;iot_security&quot;: [&quot;firmwalker&quot;, &quot;iotseeker&quot;],</span>
<span class="line">        &quot;reporting_tools&quot;: [&quot;dradis&quot;, &quot;serpico&quot;, &quot;faraday&quot;, &quot;magictree&quot;, &quot;pipal&quot;, &quot;consolidated_report&quot;]</span>
<span class="line">    }</span>
<span class="line">    </span>
<span class="line">    # Calculate category-wise availability</span>
<span class="line">    category_status = {}</span>
<span class="line">    for category, tools in tool_categories.items():</span>
<span class="line">        category_status[category] = {</span>
<span class="line">            &quot;available&quot;: sum(1 for tool in tools if tools_status.get(tool, False)),</span>
<span class="line">            &quot;total&quot;: len(tools),</span>
<span class="line">            &quot;tools&quot;: {tool: tools_status.get(tool, False) for tool in tools}</span>
<span class="line">        }</span>
<span class="line">    </span>
<span class="line">    return jsonify({</span>
<span class="line">        &quot;status&quot;: &quot;healthy&quot;,</span>
<span class="line">        &quot;message&quot;: &quot;Kali Linux Tools API Server is running&quot;,</span>
<span class="line">        &quot;tools_status&quot;: tools_status,</span>
<span class="line">        &quot;all_essential_tools_available&quot;: all_essential_tools_available,</span>
<span class="line">        &quot;tool_categories&quot;: category_status,</span>
<span class="line">        &quot;server_info&quot;: {</span>
<span class="line">            &quot;version&quot;: &quot;1.0.0&quot;,</span>
<span class="line">            &quot;total_tools&quot;: len(essential_tools),</span>
<span class="line">            &quot;available_tools&quot;: sum(1 for status in tools_status.values() if status),</span>
<span class="line">            &quot;timestamp&quot;: datetime.now().isoformat()</span>
<span class="line">        }</span>
<span class="line">    })</span>
<span class="line"></span>
<span class="line">@app.route(&quot;/mcp/capabilities&quot;, methods=[&quot;GET&quot;])</span>
<span class="line">def get_capabilities():</span>
<span class="line">    # Return tool capabilities similar to our existing MCP server</span>
<span class="line">    pass</span>
<span class="line"></span>
<span class="line">@app.route(&quot;/mcp/tools/kali_tools/&lt;tool_name&gt;&quot;, methods=[&quot;POST&quot;])</span>
<span class="line">def execute_tool(tool_name):</span>
<span class="line">    # Direct tool execution without going through the API server</span>
<span class="line">    pass</span>
<span class="line"></span>
<span class="line">def parse_args():</span>
<span class="line">    &quot;&quot;&quot;Parse command line arguments.&quot;&quot;&quot;</span>
<span class="line">    parser = argparse.ArgumentParser(description=&quot;Run the Kali Linux API Server&quot;)</span>
<span class="line">    parser.add_argument(&quot;--debug&quot;, action=&quot;store_true&quot;, help=&quot;Enable debug mode&quot;)</span>
<span class="line">    parser.add_argument(&quot;--port&quot;, type=int, default=API_PORT, help=f&quot;Port for the API server (default: {API_PORT})&quot;)</span>
<span class="line">    return parser.parse_args()</span>
<span class="line"></span>
<span class="line">if __name__ == &quot;__main__&quot;:</span>
<span class="line">    args = parse_args()</span>
<span class="line">    </span>
<span class="line">    # Set configuration from command line arguments</span>
<span class="line">    if args.debug:</span>
<span class="line">        DEBUG_MODE = True</span>
<span class="line">        os.environ[&quot;DEBUG_MODE&quot;] = &quot;1&quot;</span>
<span class="line">        logger.setLevel(logging.DEBUG)</span>
<span class="line">    </span>
<span class="line">    if args.port != API_PORT:</span>
<span class="line">        API_PORT = args.port</span>
<span class="line">    </span>
<span class="line">    logger.info(f&quot;Starting Kali Linux Tools API Server on port {API_PORT}&quot;)</span>
<span class="line">    app.run(host=&quot;0.0.0.0&quot;, port=API_PORT, debug=DEBUG_MODE)</span>
<span class="line"></span>
<span class="line"></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div><h2 id="_7-mcp-server-py增强版" tabindex="-1"><a class="header-anchor" href="#_7-mcp-server-py增强版"><span>7.mcp_server.py增强版</span></a></h2><div class="language-text line-numbers-mode" data-highlighter="prismjs" data-ext="text"><pre><code class="language-text"><span class="line">#!/usr/bin/env python3</span>
<span class="line"></span>
<span class="line"># This script connect the MCP AI agent to Kali Linux terminal and API Server.</span>
<span class="line"></span>
<span class="line"># some of the code here was inspired from https://github.com/whit3rabbit0/project_astro , be sure to check them out</span>
<span class="line"></span>
<span class="line">import sys</span>
<span class="line">import os</span>
<span class="line">import argparse</span>
<span class="line">import logging</span>
<span class="line">from typing import Dict, Any, List, Optional</span>
<span class="line">import requests</span>
<span class="line"></span>
<span class="line">from mcp.server.fastmcp import FastMCP</span>
<span class="line"></span>
<span class="line"># Configure logging</span>
<span class="line">logging.basicConfig(</span>
<span class="line">    level=logging.INFO,</span>
<span class="line">    format=&quot;%(asctime)s [%(levelname)s] %(message)s&quot;,</span>
<span class="line">    handlers=[</span>
<span class="line">        logging.StreamHandler(sys.stdout)</span>
<span class="line">    ]</span>
<span class="line">)</span>
<span class="line">logger = logging.getLogger(__name__)</span>
<span class="line"></span>
<span class="line"># Default configuration</span>
<span class="line">DEFAULT_KALI_SERVER = &quot;http://192.168.20.130:5000&quot; # change to your linux IP</span>
<span class="line">DEFAULT_REQUEST_TIMEOUT = 300  # 5 minutes default timeout for API requests</span>
<span class="line"></span>
<span class="line">class KaliToolsClient:</span>
<span class="line">    &quot;&quot;&quot;Client for communicating with the Kali Linux Tools API Server&quot;&quot;&quot;</span>
<span class="line">    </span>
<span class="line">    def __init__(self, server_url: str, timeout: int = DEFAULT_REQUEST_TIMEOUT):</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Initialize the Kali Tools Client</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            server_url: URL of the Kali Tools API Server</span>
<span class="line">            timeout: Request timeout in seconds</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        self.server_url = server_url.rstrip(&quot;/&quot;)</span>
<span class="line">        self.timeout = timeout</span>
<span class="line">        logger.info(f&quot;Initialized Kali Tools Client connecting to {server_url}&quot;)</span>
<span class="line">        </span>
<span class="line">    def safe_get(self, endpoint: str, params: Optional[Dict[str, Any]] = None) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Perform a GET request with optional query parameters.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            endpoint: API endpoint path (without leading slash)</span>
<span class="line">            params: Optional query parameters</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Response data as dictionary</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        if params is None:</span>
<span class="line">            params = {}</span>
<span class="line"></span>
<span class="line">        url = f&quot;{self.server_url}/{endpoint}&quot;</span>
<span class="line"></span>
<span class="line">        try:</span>
<span class="line">            logger.debug(f&quot;GET {url} with params: {params}&quot;)</span>
<span class="line">            response = requests.get(url, params=params, timeout=self.timeout)</span>
<span class="line">            response.raise_for_status()</span>
<span class="line">            return response.json()</span>
<span class="line">        except requests.exceptions.RequestException as e:</span>
<span class="line">            logger.error(f&quot;Request failed: {str(e)}&quot;)</span>
<span class="line">            return {&quot;error&quot;: f&quot;Request failed: {str(e)}&quot;, &quot;success&quot;: False}</span>
<span class="line">        except Exception as e:</span>
<span class="line">            logger.error(f&quot;Unexpected error: {str(e)}&quot;)</span>
<span class="line">            return {&quot;error&quot;: f&quot;Unexpected error: {str(e)}&quot;, &quot;success&quot;: False}</span>
<span class="line"></span>
<span class="line">    def safe_post(self, endpoint: str, json_data: Dict[str, Any]) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Perform a POST request with JSON data.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            endpoint: API endpoint path (without leading slash)</span>
<span class="line">            json_data: JSON data to send</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Response data as dictionary</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        url = f&quot;{self.server_url}/{endpoint}&quot;</span>
<span class="line">        </span>
<span class="line">        try:</span>
<span class="line">            logger.debug(f&quot;POST {url} with data: {json_data}&quot;)</span>
<span class="line">            response = requests.post(url, json=json_data, timeout=self.timeout)</span>
<span class="line">            response.raise_for_status()</span>
<span class="line">            return response.json()</span>
<span class="line">        except requests.exceptions.RequestException as e:</span>
<span class="line">            logger.error(f&quot;Request failed: {str(e)}&quot;)</span>
<span class="line">            return {&quot;error&quot;: f&quot;Request failed: {str(e)}&quot;, &quot;success&quot;: False}</span>
<span class="line">        except Exception as e:</span>
<span class="line">            logger.error(f&quot;Unexpected error: {str(e)}&quot;)</span>
<span class="line">            return {&quot;error&quot;: f&quot;Unexpected error: {str(e)}&quot;, &quot;success&quot;: False}</span>
<span class="line"></span>
<span class="line">    def execute_command(self, command: str) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute a generic command on the Kali server</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            command: Command to execute</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Command execution results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        return self.safe_post(&quot;api/command&quot;, {&quot;command&quot;: command})</span>
<span class="line">    </span>
<span class="line">    def check_health(self) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Check the health of the Kali Tools API Server</span>
<span class="line">        </span>
<span class="line">        Returns:</span>
<span class="line">            Health status information</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        return self.safe_get(&quot;health&quot;)</span>
<span class="line"></span>
<span class="line">def setup_mcp_server(kali_client: KaliToolsClient) -&gt; FastMCP:</span>
<span class="line">    &quot;&quot;&quot;</span>
<span class="line">    Set up the MCP server with all tool functions</span>
<span class="line">    </span>
<span class="line">    Args:</span>
<span class="line">        kali_client: Initialized KaliToolsClient</span>
<span class="line">        </span>
<span class="line">    Returns:</span>
<span class="line">        Configured FastMCP instance</span>
<span class="line">    &quot;&quot;&quot;</span>
<span class="line">    mcp = FastMCP(&quot;kali-mcp&quot;)</span>
<span class="line">    </span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def nmap_scan(target: str, scan_type: str = &quot;-sV&quot;, ports: str = &quot;&quot;, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute an Nmap scan against a target.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            target: The IP address or hostname to scan</span>
<span class="line">            scan_type: Scan type (e.g., -sV for version detection)</span>
<span class="line">            ports: Comma-separated list of ports or port ranges</span>
<span class="line">            additional_args: Additional Nmap arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Scan results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;target&quot;: target,</span>
<span class="line">            &quot;scan_type&quot;: scan_type,</span>
<span class="line">            &quot;ports&quot;: ports,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/nmap&quot;, data)</span>
<span class="line"></span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def gobuster_scan(url: str, mode: str = &quot;dir&quot;, wordlist: str = &quot;/usr/share/wordlists/dirb/common.txt&quot;, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute Gobuster to find directories, DNS subdomains, or virtual hosts.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            url: The target URL</span>
<span class="line">            mode: Scan mode (dir, dns, fuzz, vhost)</span>
<span class="line">            wordlist: Path to wordlist file</span>
<span class="line">            additional_args: Additional Gobuster arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Scan results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;url&quot;: url,</span>
<span class="line">            &quot;mode&quot;: mode,</span>
<span class="line">            &quot;wordlist&quot;: wordlist,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/gobuster&quot;, data)</span>
<span class="line"></span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def dirb_scan(url: str, wordlist: str = &quot;/usr/share/wordlists/dirb/common.txt&quot;, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute Dirb web content scanner.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            url: The target URL</span>
<span class="line">            wordlist: Path to wordlist file</span>
<span class="line">            additional_args: Additional Dirb arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Scan results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;url&quot;: url,</span>
<span class="line">            &quot;wordlist&quot;: wordlist,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/dirb&quot;, data)</span>
<span class="line"></span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def nikto_scan(target: str, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute Nikto web server scanner.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            target: The target URL or IP</span>
<span class="line">            additional_args: Additional Nikto arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Scan results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;target&quot;: target,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/nikto&quot;, data)</span>
<span class="line"></span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def sqlmap_scan(url: str, data: str = &quot;&quot;, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute SQLmap SQL injection scanner.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            url: The target URL</span>
<span class="line">            data: POST data string</span>
<span class="line">            additional_args: Additional SQLmap arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Scan results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        post_data = {</span>
<span class="line">            &quot;url&quot;: url,</span>
<span class="line">            &quot;data&quot;: data,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/sqlmap&quot;, post_data)</span>
<span class="line"></span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def metasploit_run(module: str, options: Dict[str, Any] = {}) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute a Metasploit module.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            module: The Metasploit module path</span>
<span class="line">            options: Dictionary of module options</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Module execution results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;module&quot;: module,</span>
<span class="line">            &quot;options&quot;: options</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/metasploit&quot;, data)</span>
<span class="line"></span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def hydra_attack(</span>
<span class="line">        target: str, </span>
<span class="line">        service: str, </span>
<span class="line">        username: str = &quot;&quot;, </span>
<span class="line">        username_file: str = &quot;&quot;, </span>
<span class="line">        password: str = &quot;&quot;, </span>
<span class="line">        password_file: str = &quot;&quot;, </span>
<span class="line">        additional_args: str = &quot;&quot;</span>
<span class="line">    ) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute Hydra password cracking tool.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            target: Target IP or hostname</span>
<span class="line">            service: Service to attack (ssh, ftp, http-post-form, etc.)</span>
<span class="line">            username: Single username to try</span>
<span class="line">            username_file: Path to username file</span>
<span class="line">            password: Single password to try</span>
<span class="line">            password_file: Path to password file</span>
<span class="line">            additional_args: Additional Hydra arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Attack results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;target&quot;: target,</span>
<span class="line">            &quot;service&quot;: service,</span>
<span class="line">            &quot;username&quot;: username,</span>
<span class="line">            &quot;username_file&quot;: username_file,</span>
<span class="line">            &quot;password&quot;: password,</span>
<span class="line">            &quot;password_file&quot;: password_file,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/hydra&quot;, data)</span>
<span class="line"></span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def john_crack(</span>
<span class="line">        hash_file: str, </span>
<span class="line">        wordlist: str = &quot;/usr/share/wordlists/rockyou.txt&quot;, </span>
<span class="line">        format_type: str = &quot;&quot;, </span>
<span class="line">        additional_args: str = &quot;&quot;</span>
<span class="line">    ) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute John the Ripper password cracker.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            hash_file: Path to file containing hashes</span>
<span class="line">            wordlist: Path to wordlist file</span>
<span class="line">            format_type: Hash format type</span>
<span class="line">            additional_args: Additional John arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Cracking results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;hash_file&quot;: hash_file,</span>
<span class="line">            &quot;wordlist&quot;: wordlist,</span>
<span class="line">            &quot;format&quot;: format_type,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/john&quot;, data)</span>
<span class="line"></span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def wpscan_analyze(url: str, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute WPScan WordPress vulnerability scanner.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            url: The target WordPress URL</span>
<span class="line">            additional_args: Additional WPScan arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Scan results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;url&quot;: url,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/wpscan&quot;, data)</span>
<span class="line"></span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def enum4linux_scan(target: str, additional_args: str = &quot;-a&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute Enum4linux Windows/Samba enumeration tool.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            target: The target IP or hostname</span>
<span class="line">            additional_args: Additional enum4linux arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Enumeration results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;target&quot;: target,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/enum4linux&quot;, data)</span>
<span class="line"></span>
<span class="line">    # 信息收集工具 - 网络发现和端口扫描</span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def masscan_scan(target: str, ports: str = &quot;1-1000&quot;, rate: str = &quot;1000&quot;, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute masscan with the provided parameters.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            target: The IP address or hostname to scan</span>
<span class="line">            ports: Port range to scan (default: 1-1000)</span>
<span class="line">            rate: Packets per second rate (default: 1000)</span>
<span class="line">            additional_args: Additional masscan arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Scan results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;target&quot;: target,</span>
<span class="line">            &quot;ports&quot;: ports,</span>
<span class="line">            &quot;rate&quot;: rate,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/masscan&quot;, data)</span>
<span class="line"></span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def zmap_scan(target: str, port: str = &quot;80&quot;, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute zmap with the provided parameters.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            target: The IP address or hostname to scan</span>
<span class="line">            port: Port to scan (default: 80)</span>
<span class="line">            additional_args: Additional zmap arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Scan results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;target&quot;: target,</span>
<span class="line">            &quot;port&quot;: port,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/zmap&quot;, data)</span>
<span class="line"></span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def unicornscan_scan(target: str, ports: str = &quot;1-1000&quot;, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute unicornscan with the provided parameters.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            target: The IP address or hostname to scan</span>
<span class="line">            ports: Port range to scan (default: 1-1000)</span>
<span class="line">            additional_args: Additional unicornscan arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Scan results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;target&quot;: target,</span>
<span class="line">            &quot;ports&quot;: ports,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/unicornscan&quot;, data)</span>
<span class="line"></span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def netdiscover_scan(range: str = &quot;192.168.1.0/24&quot;, interface: str = &quot;&quot;, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute netdiscover with the provided parameters.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            range: IP range to scan (default: 192.168.1.0/24)</span>
<span class="line">            interface: Network interface to use</span>
<span class="line">            additional_args: Additional netdiscover arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Scan results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;range&quot;: range,</span>
<span class="line">            &quot;interface&quot;: interface,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/netdiscover&quot;, data)</span>
<span class="line"></span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def naabu_scan(target: str, ports: str = &quot;&quot;, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute naabu with the provided parameters.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            target: The IP address or hostname to scan</span>
<span class="line">            ports: Ports to scan</span>
<span class="line">            additional_args: Additional naabu arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Scan results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;target&quot;: target,</span>
<span class="line">            &quot;ports&quot;: ports,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/naabu&quot;, data)</span>
<span class="line"></span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def rustscan_scan(target: str, ports: str = &quot;&quot;, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute rustscan with the provided parameters.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            target: The IP address or hostname to scan</span>
<span class="line">            ports: Ports to scan</span>
<span class="line">            additional_args: Additional rustscan arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Scan results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;target&quot;: target,</span>
<span class="line">            &quot;ports&quot;: ports,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/rustscan&quot;, data)</span>
<span class="line"></span>
<span class="line">    # 信息收集工具 - DNS和域名分析</span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def subfinder_scan(domain: str, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute subfinder with the provided parameters.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            domain: Domain name to scan</span>
<span class="line">            additional_args: Additional subfinder arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Scan results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;domain&quot;: domain,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/subfinder&quot;, data)</span>
<span class="line"></span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def amass_scan(domain: str, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute amass with the provided parameters.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            domain: Domain name to scan</span>
<span class="line">            additional_args: Additional amass arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Scan results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;domain&quot;: domain,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/amass&quot;, data)</span>
<span class="line"></span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def dnsrecon_scan(domain: str, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute dnsrecon with the provided parameters.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            domain: Domain name to scan</span>
<span class="line">            additional_args: Additional dnsrecon arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Scan results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;domain&quot;: domain,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/dnsrecon&quot;, data)</span>
<span class="line"></span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def dnsenum_scan(domain: str, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute dnsenum with the provided parameters.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            domain: Domain name to scan</span>
<span class="line">            additional_args: Additional dnsenum arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Scan results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;domain&quot;: domain,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/dnsenum&quot;, data)</span>
<span class="line"></span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def fierce_scan(domain: str, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute fierce with the provided parameters.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            domain: Domain name to scan</span>
<span class="line">            additional_args: Additional fierce arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Scan results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;domain&quot;: domain,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/fierce&quot;, data)</span>
<span class="line"></span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def findomain_scan(domain: str, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute findomain with the provided parameters.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            domain: Domain name to scan</span>
<span class="line">            additional_args: Additional findomain arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Scan results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;domain&quot;: domain,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/findomain&quot;, data)</span>
<span class="line"></span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def whois_scan(domain: str, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute whois with the provided parameters.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            domain: Domain name to query</span>
<span class="line">            additional_args: Additional whois arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Whois query results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;domain&quot;: domain,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/whois&quot;, data)</span>
<span class="line"></span>
<span class="line">    # 信息收集工具 - 网络服务识别</span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def whatweb_scan(target: str, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute whatweb with the provided parameters.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            target: Target URL or IP address</span>
<span class="line">            additional_args: Additional whatweb arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Scan results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;target&quot;: target,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/whatweb&quot;, data)</span>
<span class="line"></span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def wafw00f_scan(target: str, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute wafw00f with the provided parameters.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            target: Target URL or IP address</span>
<span class="line">            additional_args: Additional wafw00f arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Scan results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;target&quot;: target,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/wafw00f&quot;, data)</span>
<span class="line"></span>
<span class="line">    # 信息收集工具 - Web目录和文件扫描</span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def dirsearch_scan(url: str, wordlist: str = &quot;/usr/share/wordlists/dirb/common.txt&quot;, extensions: str = &quot;&quot;, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute dirsearch with the provided parameters.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            url: Target URL</span>
<span class="line">            wordlist: Path to wordlist file</span>
<span class="line">            extensions: File extensions to scan</span>
<span class="line">            additional_args: Additional dirsearch arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Scan results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;url&quot;: url,</span>
<span class="line">            &quot;wordlist&quot;: wordlist,</span>
<span class="line">            &quot;extensions&quot;: extensions,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/dirsearch&quot;, data)</span>
<span class="line"></span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def feroxbuster_scan(url: str, wordlist: str = &quot;/usr/share/wordlists/dirb/common.txt&quot;, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute feroxbuster with the provided parameters.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            url: Target URL</span>
<span class="line">            wordlist: Path to wordlist file</span>
<span class="line">            additional_args: Additional feroxbuster arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Scan results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;url&quot;: url,</span>
<span class="line">            &quot;wordlist&quot;: wordlist,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/feroxbuster&quot;, data)</span>
<span class="line"></span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def katana_scan(url: str, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute katana with the provided parameters.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            url: Target URL</span>
<span class="line">            additional_args: Additional katana arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Scan results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;url&quot;: url,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/katana&quot;, data)</span>
<span class="line"></span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def meg_scan(url: str, wordlist: str = &quot;/usr/share/wordlists/dirb/common.txt&quot;, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute meg with the provided parameters.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            url: Target URL</span>
<span class="line">            wordlist: Path to wordlist file</span>
<span class="line">            additional_args: Additional meg arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Scan results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;url&quot;: url,</span>
<span class="line">            &quot;wordlist&quot;: wordlist,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/meg&quot;, data)</span>
<span class="line"></span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def arjun_scan(url: str, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute arjun with the provided parameters.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            url: Target URL</span>
<span class="line">            additional_args: Additional arjun arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Scan results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;url&quot;: url,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/arjun&quot;, data)</span>
<span class="line"></span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def paramspider_scan(domain: str, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute paramspider with the provided parameters.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            domain: Domain name to scan</span>
<span class="line">            additional_args: Additional paramspider arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Scan results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;domain&quot;: domain,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/paramspider&quot;, data)</span>
<span class="line"></span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def waybackurls_scan(domain: str, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute waybackurls with the provided parameters.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            domain: Domain name to scan</span>
<span class="line">            additional_args: Additional waybackurls arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Scan results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;domain&quot;: domain,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/waybackurls&quot;, data)</span>
<span class="line"></span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def gau_scan(domain: str, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute gau with the provided parameters.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            domain: Domain name to scan</span>
<span class="line">            additional_args: Additional gau arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Scan results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;domain&quot;: domain,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/gau&quot;, data)</span>
<span class="line"></span>
<span class="line">    # 漏洞分析工具</span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def nuclei_scan(target: str, templates: str = &quot;&quot;, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute nuclei with the provided parameters.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            target: Target URL or IP address</span>
<span class="line">            templates: Nuclei templates to use</span>
<span class="line">            additional_args: Additional nuclei arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Scan results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;target&quot;: target,</span>
<span class="line">            &quot;templates&quot;: templates,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/nuclei&quot;, data)</span>
<span class="line"></span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def vulmap_scan(target: str, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute vulmap with the provided parameters.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            target: Target URL or IP address</span>
<span class="line">            additional_args: Additional vulmap arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Scan results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;target&quot;: target,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/vulmap&quot;, data)</span>
<span class="line"></span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def lynis_scan(target: str = &quot;&quot;, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute lynis with the provided parameters.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            target: Target system (optional)</span>
<span class="line">            additional_args: Additional lynis arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Scan results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;target&quot;: target,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/lynis&quot;, data)</span>
<span class="line"></span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def chkrootkit_scan(target: str = &quot;&quot;, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute chkrootkit with the provided parameters.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            target: Target system (optional)</span>
<span class="line">            additional_args: Additional chkrootkit arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Scan results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;target&quot;: target,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/chkrootkit&quot;, data)</span>
<span class="line"></span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def rkhunter_scan(target: str = &quot;&quot;, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute rkhunter with the provided parameters.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            target: Target system (optional)</span>
<span class="line">            additional_args: Additional rkhunter arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Scan results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;target&quot;: target,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/rkhunter&quot;, data)</span>
<span class="line"></span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def clamav_scan(target: str, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute clamav with the provided parameters.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            target: Target file or directory</span>
<span class="line">            additional_args: Additional clamav arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Scan results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;target&quot;: target,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/clamav&quot;, data)</span>
<span class="line"></span>
<span class="line">    # Web应用分析工具</span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def sqlmap_scan(url: str, data: str = &quot;&quot;, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute sqlmap with the provided parameters.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            url: Target URL</span>
<span class="line">            data: POST data string</span>
<span class="line">            additional_args: Additional sqlmap arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Scan results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data_params = {</span>
<span class="line">            &quot;url&quot;: url,</span>
<span class="line">            &quot;data&quot;: data,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/sqlmap&quot;, data_params)</span>
<span class="line"></span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def wpscan_analyze(url: str, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute wpscan with the provided parameters.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            url: Target WordPress URL</span>
<span class="line">            additional_args: Additional wpscan arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Scan results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;url&quot;: url,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/wpscan&quot;, data)</span>
<span class="line"></span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def joomscan_scan(url: str, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute joomscan with the provided parameters.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            url: Target Joomla URL</span>
<span class="line">            additional_args: Additional joomscan arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Scan results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;url&quot;: url,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/joomscan&quot;, data)</span>
<span class="line"></span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def droopescan_scan(url: str, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute droopescan with the provided parameters.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            url: Target Drupal URL</span>
<span class="line">            additional_args: Additional droopescan arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Scan results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;url&quot;: url,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/droopescan&quot;, data)</span>
<span class="line"></span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def cmsmap_scan(url: str, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute cmsmap with the provided parameters.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            url: Target CMS URL</span>
<span class="line">            additional_args: Additional cmsmap arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Scan results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;url&quot;: url,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/cmsmap&quot;, data)</span>
<span class="line"></span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def wapiti_scan(url: str, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute wapiti with the provided parameters.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            url: Target URL</span>
<span class="line">            additional_args: Additional wapiti arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Scan results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;url&quot;: url,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/wapiti&quot;, data)</span>
<span class="line"></span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def arachni_scan(url: str, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute arachni with the provided parameters.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            url: Target URL</span>
<span class="line">            additional_args: Additional arachni arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Scan results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;url&quot;: url,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/arachni&quot;, data)</span>
<span class="line"></span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def skipfish_scan(url: str, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute skipfish with the provided parameters.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            url: Target URL</span>
<span class="line">            additional_args: Additional skipfish arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Scan results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;url&quot;: url,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/skipfish&quot;, data)</span>
<span class="line"></span>
<span class="line">    # 密码攻击类工具</span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def hydra_attack(target: str, service: str, username: str = &quot;&quot;, username_file: str = &quot;&quot;, </span>
<span class="line">                    password: str = &quot;&quot;, password_file: str = &quot;&quot;, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute hydra password cracking tool.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            target: Target IP or hostname</span>
<span class="line">            service: Service to attack (ssh, ftp, http-post-form, etc.)</span>
<span class="line">            username: Single username to try</span>
<span class="line">            username_file: Path to username file</span>
<span class="line">            password: Single password to try</span>
<span class="line">            password_file: Path to password file</span>
<span class="line">            additional_args: Additional Hydra arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Attack results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;target&quot;: target,</span>
<span class="line">            &quot;service&quot;: service,</span>
<span class="line">            &quot;username&quot;: username,</span>
<span class="line">            &quot;username_file&quot;: username_file,</span>
<span class="line">            &quot;password&quot;: password,</span>
<span class="line">            &quot;password_file&quot;: password_file,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/hydra&quot;, data)</span>
<span class="line"></span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def john_crack(hash_file: str, wordlist: str = &quot;/usr/share/wordlists/rockyou.txt&quot;, </span>
<span class="line">                  format_type: str = &quot;&quot;, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute John the Ripper password cracker.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            hash_file: Path to file containing hashes</span>
<span class="line">            wordlist: Path to wordlist file</span>
<span class="line">            format_type: Hash format type</span>
<span class="line">            additional_args: Additional John arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Cracking results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;hash_file&quot;: hash_file,</span>
<span class="line">            &quot;wordlist&quot;: wordlist,</span>
<span class="line">            &quot;format_type&quot;: format_type,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/john&quot;, data)</span>
<span class="line"></span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def hashcat_attack(hash: str, hash_type: str = &quot;0&quot;, </span>
<span class="line">                      wordlist: str = &quot;/usr/share/wordlists/rockyou.txt&quot;, </span>
<span class="line">                      additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute hashcat password recovery tool.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            hash: Hash value to crack</span>
<span class="line">            hash_type: Hash type identifier</span>
<span class="line">            wordlist: Path to wordlist file</span>
<span class="line">            additional_args: Additional hashcat arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Attack results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;hash&quot;: hash,</span>
<span class="line">            &quot;hash_type&quot;: hash_type,</span>
<span class="line">            &quot;wordlist&quot;: wordlist,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/hashcat&quot;, data)</span>
<span class="line"></span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def medusa_attack(target: str, service: str, username: str = &quot;&quot;, username_file: str = &quot;&quot;, </span>
<span class="line">                     password: str = &quot;&quot;, password_file: str = &quot;&quot;, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute medusa network login cracker.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            target: Target IP or hostname</span>
<span class="line">            service: Service to attack</span>
<span class="line">            username: Single username to try</span>
<span class="line">            username_file: Path to username file</span>
<span class="line">            password: Single password to try</span>
<span class="line">            password_file: Path to password file</span>
<span class="line">            additional_args: Additional medusa arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Attack results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;target&quot;: target,</span>
<span class="line">            &quot;service&quot;: service,</span>
<span class="line">            &quot;username&quot;: username,</span>
<span class="line">            &quot;username_file&quot;: username_file,</span>
<span class="line">            &quot;password&quot;: password,</span>
<span class="line">            &quot;password_file&quot;: password_file,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/medusa&quot;, data)</span>
<span class="line"></span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def patator_attack(module: str, target: str, username: str = &quot;&quot;, username_file: str = &quot;&quot;, </span>
<span class="line">                      password: str = &quot;&quot;, password_file: str = &quot;&quot;, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute patator multi-purpose brute-forcer.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            module: Attack module to use</span>
<span class="line">            target: Target IP or hostname</span>
<span class="line">            username: Single username to try</span>
<span class="line">            username_file: Path to username file</span>
<span class="line">            password: Single password to try</span>
<span class="line">            password_file: Path to password file</span>
<span class="line">            additional_args: Additional patator arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Attack results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;module&quot;: module,</span>
<span class="line">            &quot;target&quot;: target,</span>
<span class="line">            &quot;username&quot;: username,</span>
<span class="line">            &quot;username_file&quot;: username_file,</span>
<span class="line">            &quot;password&quot;: password,</span>
<span class="line">            &quot;password_file&quot;: password_file,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/patator&quot;, data)</span>
<span class="line"></span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def crowbar_attack(target: str, service: str, username: str = &quot;&quot;, username_file: str = &quot;&quot;, </span>
<span class="line">                      password: str = &quot;&quot;, password_file: str = &quot;&quot;, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute crowbar brute force tool.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            target: Target IP or hostname</span>
<span class="line">            service: Service to attack</span>
<span class="line">            username: Single username to try</span>
<span class="line">            username_file: Path to username file</span>
<span class="line">            password: Single password to try</span>
<span class="line">            password_file: Path to password file</span>
<span class="line">            additional_args: Additional crowbar arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Attack results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;target&quot;: target,</span>
<span class="line">            &quot;service&quot;: service,</span>
<span class="line">            &quot;username&quot;: username,</span>
<span class="line">            &quot;username_file&quot;: username_file,</span>
<span class="line">            &quot;password&quot;: password,</span>
<span class="line">            &quot;password_file&quot;: password_file,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/crowbar&quot;, data)</span>
<span class="line"></span>
<span class="line">    # 无线攻击类工具</span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def aircrack_scan(interface: str = &quot;&quot;, bssid: str = &quot;&quot;, capture_file: str = &quot;&quot;, </span>
<span class="line">                     wordlist: str = &quot;/usr/share/wordlists/rockyou.txt&quot;, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute aircrack-ng wireless security tool.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            interface: Wireless interface to use</span>
<span class="line">            bssid: Target BSSID</span>
<span class="line">            capture_file: Path to capture file</span>
<span class="line">            wordlist: Path to wordlist file</span>
<span class="line">            additional_args: Additional aircrack arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Scan results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;interface&quot;: interface,</span>
<span class="line">            &quot;bssid&quot;: bssid,</span>
<span class="line">            &quot;capture_file&quot;: capture_file,</span>
<span class="line">            &quot;wordlist&quot;: wordlist,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/aircrack&quot;, data)</span>
<span class="line"></span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def reaver_attack(interface: str, bssid: str, channel: str = &quot;&quot;, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute reaver WPS attack tool.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            interface: Wireless interface to use</span>
<span class="line">            bssid: Target BSSID</span>
<span class="line">            channel: Wireless channel</span>
<span class="line">            additional_args: Additional reaver arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Attack results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;interface&quot;: interface,</span>
<span class="line">            &quot;bssid&quot;: bssid,</span>
<span class="line">            &quot;channel&quot;: channel,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/reaver&quot;, data)</span>
<span class="line"></span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def wifite_scan(interface: str, target_bssid: str = &quot;&quot;, channel: str = &quot;&quot;, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute wifite automated wireless attack tool.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            interface: Wireless interface to use</span>
<span class="line">            target_bssid: Target BSSID</span>
<span class="line">            channel: Wireless channel</span>
<span class="line">            additional_args: Additional wifite arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Scan results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;interface&quot;: interface,</span>
<span class="line">            &quot;target_bssid&quot;: target_bssid,</span>
<span class="line">            &quot;channel&quot;: channel,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/wifite&quot;, data)</span>
<span class="line"></span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def wifiphisher_attack(interface: str, channel: str = &quot;&quot;, essid: str = &quot;&quot;, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute wifiphisher wireless phishing tool.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            interface: Wireless interface to use</span>
<span class="line">            channel: Wireless channel</span>
<span class="line">            essid: Target ESSID</span>
<span class="line">            additional_args: Additional wifiphisher arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Attack results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;interface&quot;: interface,</span>
<span class="line">            &quot;channel&quot;: channel,</span>
<span class="line">            &quot;essid&quot;: essid,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/wifiphisher&quot;, data)</span>
<span class="line"></span>
<span class="line">    # 漏洞利用类工具</span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def beef_exploit(hook_url: str = &quot;&quot;, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute BeEF browser exploitation framework.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            hook_url: Hook URL for BeEF</span>
<span class="line">            additional_args: Additional BeEF arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Exploitation results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;hook_url&quot;: hook_url,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/beef&quot;, data)</span>
<span class="line"></span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def empire_exploit(listener_name: str = &quot;&quot;, listener_type: str = &quot;http&quot;, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute Empire post-exploitation framework.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            listener_name: Listener name for Empire</span>
<span class="line">            listener_type: Listener type (http, https, etc.)</span>
<span class="line">            additional_args: Additional Empire arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Exploitation results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;listener_name&quot;: listener_name,</span>
<span class="line">            &quot;listener_type&quot;: listener_type,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/empire&quot;, data)</span>
<span class="line"></span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def set_attack(attack_vector: str, payload: str = &quot;&quot;, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute Social Engineer Toolkit.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            attack_vector: Attack vector to use</span>
<span class="line">            payload: Payload to deliver</span>
<span class="line">            additional_args: Additional SET arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Attack results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;attack_vector&quot;: attack_vector,</span>
<span class="line">            &quot;payload&quot;: payload,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/set&quot;, data)</span>
<span class="line"></span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def gophish_attack(config_file: str = &quot;&quot;, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute GoPhish phishing framework.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            config_file: Configuration file for GoPhish</span>
<span class="line">            additional_args: Additional GoPhish arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Attack results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;config_file&quot;: config_file,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/gophish&quot;, data)</span>
<span class="line"></span>
<span class="line">    # 后渗透测试类工具</span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def mimikatz_attack(command: str, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute Mimikatz Windows credential extraction tool.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            command: Mimikatz command to execute</span>
<span class="line">            additional_args: Additional arguments for Mimikatz</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Attack results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;command&quot;: command,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/mimikatz&quot;, data)</span>
<span class="line"></span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def powersploit_exploit(module: str = &quot;&quot;, script_path: str = &quot;&quot;, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute PowerSploit PowerShell penetration testing framework.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            module: PowerSploit module to use</span>
<span class="line">            script_path: Path to PowerShell script</span>
<span class="line">            additional_args: Additional arguments for PowerSploit</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Exploitation results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;module&quot;: module,</span>
<span class="line">            &quot;script_path&quot;: script_path,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/powersploit&quot;, data)</span>
<span class="line"></span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def psexec_attack(target: str, command: str, username: str = &quot;&quot;, password: str = &quot;&quot;, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute PsExec remote execution tool.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            target: Target Windows machine</span>
<span class="line">            command: Command to execute on target</span>
<span class="line">            username: Username for authentication</span>
<span class="line">            password: Password for authentication</span>
<span class="line">            additional_args: Additional arguments for PsExec</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Attack results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;target&quot;: target,</span>
<span class="line">            &quot;command&quot;: command,</span>
<span class="line">            &quot;username&quot;: username,</span>
<span class="line">            &quot;password&quot;: password,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/psexec&quot;, data)</span>
<span class="line"></span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def winexe_attack(target: str, command: str, username: str = &quot;&quot;, password: str = &quot;&quot;, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute Winexe Windows remote command execution tool.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            target: Target Windows machine</span>
<span class="line">            command: Command to execute on target</span>
<span class="line">            username: Username for authentication</span>
<span class="line">            password: Password for authentication</span>
<span class="line">            additional_args: Additional arguments for Winexe</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Attack results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;target&quot;: target,</span>
<span class="line">            &quot;command&quot;: command,</span>
<span class="line">            &quot;username&quot;: username,</span>
<span class="line">            &quot;password&quot;: password,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/winexe&quot;, data)</span>
<span class="line"></span>
<span class="line">    # Web扫描和爬虫工具</span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def ffuf_scan(url: str, wordlist: str = &quot;/usr/share/wordlists/dirb/common.txt&quot;, extensions: str = &quot;&quot;, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute FFuF web fuzzing tool.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            url: Target URL to scan</span>
<span class="line">            wordlist: Path to wordlist file</span>
<span class="line">            extensions: File extensions to scan (e.g., php,html)</span>
<span class="line">            additional_args: Additional FFuF arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Scan results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;url&quot;: url,</span>
<span class="line">            &quot;wordlist&quot;: wordlist,</span>
<span class="line">            &quot;extensions&quot;: extensions,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/ffuf&quot;, data)</span>
<span class="line"></span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def wfuzz_scan(url: str, wordlist: str = &quot;/usr/share/wordlists/dirb/common.txt&quot;, payload: str = &quot;&quot;, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute Wfuzz web application fuzzer.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            url: Target URL to scan</span>
<span class="line">            wordlist: Path to wordlist file</span>
<span class="line">            payload: Payload to fuzz</span>
<span class="line">            additional_args: Additional Wfuzz arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Scan results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;url&quot;: url,</span>
<span class="line">            &quot;wordlist&quot;: wordlist,</span>
<span class="line">            &quot;payload&quot;: payload,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/wfuzz&quot;, data)</span>
<span class="line"></span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def cewl_generate(url: str, depth: int = 2, min_word_length: int = 3, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute CeWL custom wordlist generator.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            url: Target URL to crawl</span>
<span class="line">            depth: Crawling depth</span>
<span class="line">            min_word_length: Minimum word length</span>
<span class="line">            additional_args: Additional CeWL arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Generated wordlist</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;url&quot;: url,</span>
<span class="line">            &quot;depth&quot;: depth,</span>
<span class="line">            &quot;min_word_length&quot;: min_word_length,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/cewl&quot;, data)</span>
<span class="line"></span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def scrapy_crawl(url: str, spider: str = &quot;&quot;, output_file: str = &quot;&quot;, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute Scrapy web crawling framework.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            url: Target URL to crawl</span>
<span class="line">            spider: Spider to use</span>
<span class="line">            output_file: Output file for results</span>
<span class="line">            additional_args: Additional Scrapy arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Crawling results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;url&quot;: url,</span>
<span class="line">            &quot;spider&quot;: spider,</span>
<span class="line">            &quot;output_file&quot;: output_file,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/scrapy&quot;, data)</span>
<span class="line"></span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def gospider_scan(url: str, threads: int = 10, depth: int = 3, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute GoSpider web spider.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            url: Target URL to scan</span>
<span class="line">            threads: Number of threads</span>
<span class="line">            depth: Crawling depth</span>
<span class="line">            additional_args: Additional GoSpider arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Scan results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;url&quot;: url,</span>
<span class="line">            &quot;threads&quot;: threads,</span>
<span class="line">            &quot;depth&quot;: depth,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/gospider&quot;, data)</span>
<span class="line"></span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def linkfinder_analyze(url: str, output_file: str = &quot;&quot;, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute LinkFinder JavaScript endpoint discovery tool.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            url: Target URL to analyze</span>
<span class="line">            output_file: Output file for results</span>
<span class="line">            additional_args: Additional LinkFinder arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Analysis results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;url&quot;: url,</span>
<span class="line">            &quot;output_file&quot;: output_file,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/linkfinder&quot;, data)</span>
<span class="line"></span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def js_scan_analyze(url: str, output_file: str = &quot;&quot;, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute JS-Scan JavaScript analysis tool.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            url: Target URL to analyze</span>
<span class="line">            output_file: Output file for results</span>
<span class="line">            additional_args: Additional JS-Scan arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Analysis results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;url&quot;: url,</span>
<span class="line">            &quot;output_file&quot;: output_file,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/js_scan&quot;, data)</span>
<span class="line"></span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def secretfinder_scan(url: str, output_file: str = &quot;&quot;, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute SecretFinder secret discovery tool.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            url: Target URL to scan</span>
<span class="line">            output_file: Output file for results</span>
<span class="line">            additional_args: Additional SecretFinder arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Scan results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;url&quot;: url,</span>
<span class="line">            &quot;output_file&quot;: output_file,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/secretfinder&quot;, data)</span>
<span class="line"></span>
<span class="line">    # 渗透测试报告生成工具</span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def dradis_report(project_name: str, template: str = &quot;default&quot;, output_format: str = &quot;pdf&quot;, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Generate penetration testing report using Dradis.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            project_name: Name of the Dradis project</span>
<span class="line">            template: Report template to use</span>
<span class="line">            output_format: Output format (pdf, html, docx)</span>
<span class="line">            additional_args: Additional Dradis arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Report generation results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;project_name&quot;: project_name,</span>
<span class="line">            &quot;template&quot;: template,</span>
<span class="line">            &quot;output_format&quot;: output_format,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/dradis&quot;, data)</span>
<span class="line"></span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def serpico_report(template: str = &quot;default&quot;, findings_file: str = &quot;&quot;, output_file: str = &quot;&quot;, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Generate penetration testing report using Serpico.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            template: Report template to use</span>
<span class="line">            findings_file: Path to findings file</span>
<span class="line">            output_file: Output file path</span>
<span class="line">            additional_args: Additional Serpico arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Report generation results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;template&quot;: template,</span>
<span class="line">            &quot;findings_file&quot;: findings_file,</span>
<span class="line">            &quot;output_file&quot;: output_file,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/serpico&quot;, data)</span>
<span class="line"></span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def faraday_report(workspace: str, template: str = &quot;default&quot;, output_format: str = &quot;html&quot;, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Generate collaborative penetration testing report using Faraday.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            workspace: Faraday workspace name</span>
<span class="line">            template: Report template to use</span>
<span class="line">            output_format: Output format (html, pdf, json)</span>
<span class="line">            additional_args: Additional Faraday arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Report generation results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;workspace&quot;: workspace,</span>
<span class="line">            &quot;template&quot;: template,</span>
<span class="line">            &quot;output_format&quot;: output_format,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/faraday&quot;, data)</span>
<span class="line"></span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def magictree_report(xml_file: str, template: str = &quot;default&quot;, output_file: str = &quot;&quot;, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Generate penetration testing report using MagicTree.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            xml_file: Path to XML data file</span>
<span class="line">            template: Report template to use</span>
<span class="line">            output_file: Output file path</span>
<span class="line">            additional_args: Additional MagicTree arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Report generation results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;xml_file&quot;: xml_file,</span>
<span class="line">            &quot;template&quot;: template,</span>
<span class="line">            &quot;output_file&quot;: output_file,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/magictree&quot;, data)</span>
<span class="line"></span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def pipal_analyze(password_file: str, analysis_type: str = &quot;basic&quot;, output_file: str = &quot;&quot;, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Generate password analysis report using Pipal.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            password_file: Path to password file</span>
<span class="line">            analysis_type: Type of analysis (basic, advanced, full)</span>
<span class="line">            output_file: Output file path</span>
<span class="line">            additional_args: Additional Pipal arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Password analysis results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;password_file&quot;: password_file,</span>
<span class="line">            &quot;analysis_type&quot;: analysis_type,</span>
<span class="line">            &quot;output_file&quot;: output_file,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/pipal&quot;, data)</span>
<span class="line"></span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def generate_consolidated_report(tool_results: List[str], template: str = &quot;comprehensive&quot;, output_format: str = &quot;pdf&quot;, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Generate consolidated penetration testing report from multiple tool results.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            tool_results: List of tool result files/paths</span>
<span class="line">            template: Report template to use</span>
<span class="line">            output_format: Output format (pdf, html, docx)</span>
<span class="line">            additional_args: Additional arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Consolidated report generation results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;tool_results&quot;: tool_results,</span>
<span class="line">            &quot;template&quot;: template,</span>
<span class="line">            &quot;output_format&quot;: output_format,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/consolidated_report&quot;, data)</span>
<span class="line"></span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def hakrawler_scan(url: str, depth: int = 3, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute Hakrawler web crawler.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            url: Target URL to scan</span>
<span class="line">            depth: Crawling depth</span>
<span class="line">            additional_args: Additional Hakrawler arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Scan results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;url&quot;: url,</span>
<span class="line">            &quot;depth&quot;: depth,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/hakrawler&quot;, data)</span>
<span class="line"></span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def crawley_scan(url: str, output_file: str = &quot;&quot;, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute Crawley web crawler.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            url: Target URL to scan</span>
<span class="line">            output_file: Output file for results</span>
<span class="line">            additional_args: Additional Crawley arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Scan results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;url&quot;: url,</span>
<span class="line">            &quot;output_file&quot;: output_file,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/crawley&quot;, data)</span>
<span class="line"></span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def photon_scan(url: str, threads: int = 10, level: int = 3, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute Photon web crawler.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            url: Target URL to scan</span>
<span class="line">            threads: Number of threads</span>
<span class="line">            level: Crawling level</span>
<span class="line">            additional_args: Additional Photon arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Scan results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;url&quot;: url,</span>
<span class="line">            &quot;threads&quot;: threads,</span>
<span class="line">            &quot;level&quot;: level,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/photon&quot;, data)</span>
<span class="line"></span>
<span class="line">    # 网络分析工具</span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def netcat_scan(target: str, port: int, listen: bool = False, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute Netcat network utility.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            target: Target host or IP</span>
<span class="line">            port: Target port</span>
<span class="line">            listen: Listen mode</span>
<span class="line">            additional_args: Additional Netcat arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Scan results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;target&quot;: target,</span>
<span class="line">            &quot;port&quot;: port,</span>
<span class="line">            &quot;listen&quot;: listen,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/netcat&quot;, data)</span>
<span class="line"></span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def traceroute_scan(target: str, max_ttl: int = 30, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute Traceroute network diagnostic tool.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            target: Target host or IP</span>
<span class="line">            max_ttl: Maximum TTL value</span>
<span class="line">            additional_args: Additional Traceroute arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Scan results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;target&quot;: target,</span>
<span class="line">            &quot;max_ttl&quot;: max_ttl,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/traceroute&quot;, data)</span>
<span class="line"></span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def tcpdump_capture(interface: str = &quot;any&quot;, filter: str = &quot;&quot;, output_file: str = &quot;&quot;, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute Tcpdump packet analyzer.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            interface: Network interface to capture</span>
<span class="line">            filter: Packet filter expression</span>
<span class="line">            output_file: Output file for capture</span>
<span class="line">            additional_args: Additional Tcpdump arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Capture results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;interface&quot;: interface,</span>
<span class="line">            &quot;filter&quot;: filter,</span>
<span class="line">            &quot;output_file&quot;: output_file,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/tcpdump&quot;, data)</span>
<span class="line"></span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def socat_connect(source: str, destination: str, options: str = &quot;&quot;, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute Socat multipurpose relay tool.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            source: Source address specification</span>
<span class="line">            destination: Destination address specification</span>
<span class="line">            options: Socat options</span>
<span class="line">            additional_args: Additional Socat arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Connection results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;source&quot;: source,</span>
<span class="line">            &quot;destination&quot;: destination,</span>
<span class="line">            &quot;options&quot;: options,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/socat&quot;, data)</span>
<span class="line"></span>
<span class="line">    # 漏洞扫描工具</span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def nmap_nse_scan(target: str, script: str = &quot;&quot;, script_args: str = &quot;&quot;, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute Nmap with NSE scripts.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            target: Target host or IP</span>
<span class="line">            script: NSE script to run</span>
<span class="line">            script_args: Script arguments</span>
<span class="line">            additional_args: Additional Nmap arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Scan results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;target&quot;: target,</span>
<span class="line">            &quot;script&quot;: script,</span>
<span class="line">            &quot;script_args&quot;: script_args,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/nmap_nse&quot;, data)</span>
<span class="line"></span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def vulners_scan(target: str, port: int = 0, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute Vulners vulnerability scanner.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            target: Target host or IP</span>
<span class="line">            port: Target port</span>
<span class="line">            additional_args: Additional Vulners arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Scan results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;target&quot;: target,</span>
<span class="line">            &quot;port&quot;: port,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/vulners&quot;, data)</span>
<span class="line"></span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def sn1per_scan(target: str, mode: str = &quot;recon&quot;, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute Sn1per penetration testing framework.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            target: Target host or IP</span>
<span class="line">            mode: Scan mode (recon, port, web, etc.)</span>
<span class="line">            additional_args: Additional Sn1per arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Scan results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;target&quot;: target,</span>
<span class="line">            &quot;mode&quot;: mode,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/sn1per&quot;, data)</span>
<span class="line"></span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def lazyrecon_scan(target: str, output_dir: str = &quot;&quot;, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute LazyRecon reconnaissance framework.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            target: Target domain or IP</span>
<span class="line">            output_dir: Output directory</span>
<span class="line">            additional_args: Additional LazyRecon arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Scan results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;target&quot;: target,</span>
<span class="line">            &quot;output_dir&quot;: output_dir,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/lazyrecon&quot;, data)</span>
<span class="line"></span>
<span class="line">    # 密码分析工具</span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def crunch_generate(min_length: int, max_length: int, charset: str = &quot;&quot;, output_file: str = &quot;&quot;, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute Crunch wordlist generator.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            min_length: Minimum password length</span>
<span class="line">            max_length: Maximum password length</span>
<span class="line">            charset: Character set to use</span>
<span class="line">            output_file: Output file for wordlist</span>
<span class="line">            additional_args: Additional Crunch arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Generated wordlist</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;min_length&quot;: min_length,</span>
<span class="line">            &quot;max_length&quot;: max_length,</span>
<span class="line">            &quot;charset&quot;: charset,</span>
<span class="line">            &quot;output_file&quot;: output_file,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/crunch&quot;, data)</span>
<span class="line"></span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def johnny_attack(hash_file: str, wordlist: str = &quot;/usr/share/wordlists/rockyou.txt&quot;, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute Johnny password cracker.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            hash_file: Path to file containing hashes</span>
<span class="line">            wordlist: Path to wordlist file</span>
<span class="line">            additional_args: Additional Johnny arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Cracking results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;hash_file&quot;: hash_file,</span>
<span class="line">            &quot;wordlist&quot;: wordlist,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/johnny&quot;, data)</span>
<span class="line"></span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def hash_identifier_analyze(hash_string: str, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute Hash-Identifier hash type analyzer.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            hash_string: Hash string to identify</span>
<span class="line">            additional_args: Additional Hash-Identifier arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Analysis results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;hash_string&quot;: hash_string,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/hash_identifier&quot;, data)</span>
<span class="line"></span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def wordlists_manage(action: str = &quot;list&quot;, wordlist_path: str = &quot;&quot;, search_term: str = &quot;&quot;, output_file: str = &quot;&quot;, min_length: str = &quot;&quot;, max_length: str = &quot;&quot;, pattern: str = &quot;&quot;, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Manage and manipulate wordlists.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            action: Action to perform (list, search, combine, filter)</span>
<span class="line">            wordlist_path: Path to wordlist file(s)</span>
<span class="line">            search_term: Term to search for in wordlist</span>
<span class="line">            output_file: Output file for results</span>
<span class="line">            min_length: Minimum word length for filtering</span>
<span class="line">            max_length: Maximum word length for filtering</span>
<span class="line">            pattern: Pattern to match for filtering</span>
<span class="line">            additional_args: Additional wordlists arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Wordlist management results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;action&quot;: action,</span>
<span class="line">            &quot;wordlist_path&quot;: wordlist_path,</span>
<span class="line">            &quot;search_term&quot;: search_term,</span>
<span class="line">            &quot;output_file&quot;: output_file,</span>
<span class="line">            &quot;min_length&quot;: min_length,</span>
<span class="line">            &quot;max_length&quot;: max_length,</span>
<span class="line">            &quot;pattern&quot;: pattern,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/wordlists&quot;, data)</span>
<span class="line"></span>
<span class="line">    # 逆向工程工具</span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def ghidra_analyze(file_path: str, script: str = &quot;&quot;, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute Ghidra reverse engineering framework.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            file_path: Path to file to analyze</span>
<span class="line">            script: Ghidra script to run</span>
<span class="line">            additional_args: Additional Ghidra arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Analysis results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;file_path&quot;: file_path,</span>
<span class="line">            &quot;script&quot;: script,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/ghidra&quot;, data)</span>
<span class="line"></span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def ollydbg_analyze(file_path: str, breakpoint: str = &quot;&quot;, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute OllyDbg debugger.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            file_path: Path to executable file</span>
<span class="line">            breakpoint: Breakpoint to set</span>
<span class="line">            additional_args: Additional OllyDbg arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Analysis results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;file_path&quot;: file_path,</span>
<span class="line">            &quot;breakpoint&quot;: breakpoint,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/ollydbg&quot;, data)</span>
<span class="line"></span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def gdb_analyze(file_path: str, command: str = &quot;&quot;, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute GDB debugger.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            file_path: Path to executable file</span>
<span class="line">            command: GDB command to execute</span>
<span class="line">            additional_args: Additional GDB arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Analysis results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;file_path&quot;: file_path,</span>
<span class="line">            &quot;command&quot;: command,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/gdb&quot;, data)</span>
<span class="line"></span>
<span class="line">    # 其他安全工具</span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def exploitdb_search(query: str, platform: str = &quot;&quot;, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute ExploitDB search.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            query: Search query</span>
<span class="line">            platform: Target platform</span>
<span class="line">            additional_args: Additional ExploitDB arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Search results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;query&quot;: query,</span>
<span class="line">            &quot;platform&quot;: platform,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/exploitdb&quot;, data)</span>
<span class="line"></span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def mobsf_analyze(file_path: str, scan_type: str = &quot;static&quot;, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute MobSF mobile security framework.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            file_path: Path to mobile app file</span>
<span class="line">            scan_type: Scan type (static, dynamic)</span>
<span class="line">            additional_args: Additional MobSF arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Analysis results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;file_path&quot;: file_path,</span>
<span class="line">            &quot;scan_type&quot;: scan_type,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/mobsf&quot;, data)</span>
<span class="line"></span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def apktool_decompile(apk_file: str, output_dir: str = &quot;&quot;, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute Apktool APK decompiler.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            apk_file: Path to APK file</span>
<span class="line">            output_dir: Output directory</span>
<span class="line">            additional_args: Additional Apktool arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Decompilation results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;apk_file&quot;: apk_file,</span>
<span class="line">            &quot;output_dir&quot;: output_dir,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/apktool&quot;, data)</span>
<span class="line"></span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def pacu_attack(module: str = &quot;&quot;, target: str = &quot;&quot;, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute Pacu AWS exploitation framework.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            module: Pacu module to run</span>
<span class="line">            target: Target AWS account</span>
<span class="line">            additional_args: Additional Pacu arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Attack results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;module&quot;: module,</span>
<span class="line">            &quot;target&quot;: target,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/pacu&quot;, data)</span>
<span class="line"></span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def scout_suite_scan(target: str, service: str = &quot;aws&quot;, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute Scout Suite cloud security scanner.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            target: Target cloud environment</span>
<span class="line">            service: Cloud service (aws, azure, gcp)</span>
<span class="line">            additional_args: Additional Scout Suite arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Scan results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;target&quot;: target,</span>
<span class="line">            &quot;service&quot;: service,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/scout_suite&quot;, data)</span>
<span class="line"></span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def cloudsploit_scan(service: str = &quot;aws&quot;, scan_type: str = &quot;all&quot;, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute CloudSploit cloud security scanner.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            service: Cloud service (aws, azure, gcp)</span>
<span class="line">            scan_type: Scan type (all, compliance, security)</span>
<span class="line">            additional_args: Additional CloudSploit arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Scan results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;service&quot;: service,</span>
<span class="line">            &quot;scan_type&quot;: scan_type,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/cloudsploit&quot;, data)</span>
<span class="line"></span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def firmwalker_scan(firmware_path: str, output_file: str = &quot;&quot;, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute Firmwalker firmware analysis tool.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            firmware_path: Path to firmware file</span>
<span class="line">            output_file: Output file for results</span>
<span class="line">            additional_args: Additional Firmwalker arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Analysis results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;firmware_path&quot;: firmware_path,</span>
<span class="line">            &quot;output_file&quot;: output_file,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/firmwalker&quot;, data)</span>
<span class="line"></span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def iotseeker_scan(firmware_path: str, output_file: str = &quot;&quot;, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute IoTSeeker IoT device scanner.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            firmware_path: Path to firmware file</span>
<span class="line">            output_file: Output file for results</span>
<span class="line">            additional_args: Additional IoTSeeker arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Scan results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;firmware_path&quot;: firmware_path,</span>
<span class="line">            &quot;output_file&quot;: output_file,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/iotseeker&quot;, data)</span>
<span class="line"></span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def server_health() -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Check the health status of the Kali API server.</span>
<span class="line">        </span>
<span class="line">        Returns:</span>
<span class="line">            Server health information</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        return kali_client.check_health()</span>
<span class="line">    </span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def execute_command(command: str) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute an arbitrary command on the Kali server.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            command: The command to execute</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Command execution results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        return kali_client.execute_command(command)</span>
<span class="line"></span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def sublist3r_scan(domain: str, threads: int = 40, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute Sublist3r subdomain enumeration tool.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            domain: Target domain name</span>
<span class="line">            threads: Number of threads to use</span>
<span class="line">            additional_args: Additional Sublist3r arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Subdomain enumeration results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;domain&quot;: domain,</span>
<span class="line">            &quot;threads&quot;: threads,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/sublist3r&quot;, data)</span>
<span class="line"></span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def openvas_scan(target: str, scan_config: str = &quot;Full and fast&quot;, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute OpenVAS vulnerability scanner.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            target: Target IP or hostname</span>
<span class="line">            scan_config: Scan configuration profile</span>
<span class="line">            additional_args: Additional OpenVAS arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Vulnerability scan results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;target&quot;: target,</span>
<span class="line">            &quot;scan_config&quot;: scan_config,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/openvas&quot;, data)</span>
<span class="line"></span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def netsparker_scan(url: str, scan_profile: str = &quot;Full Scan&quot;, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute Netsparker web application security scanner.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            url: Target URL</span>
<span class="line">            scan_profile: Scan profile configuration</span>
<span class="line">            additional_args: Additional Netsparker arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Web application scan results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;url&quot;: url,</span>
<span class="line">            &quot;scan_profile&quot;: scan_profile,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/netsparker&quot;, data)</span>
<span class="line"></span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def wireshark_capture(interface: str = &quot;any&quot;, capture_filter: str = &quot;&quot;, output_file: str = &quot;&quot;, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        Execute Wireshark network protocol analyzer.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            interface: Network interface to capture on</span>
<span class="line">            capture_filter: BPF capture filter expression</span>
<span class="line">            output_file: Output file for captured packets</span>
<span class="line">            additional_args: Additional Wireshark/tshark arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Network capture results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;interface&quot;: interface,</span>
<span class="line">            &quot;capture_filter&quot;: capture_filter,</span>
<span class="line">            &quot;output_file&quot;: output_file,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/wireshark&quot;, data)</span>
<span class="line"></span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def xsser_scan(url: str, payload: str = &quot;&quot;, method: str = &quot;GET&quot;, additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;Execute XSSer XSS vulnerability scanner.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            url: The target URL</span>
<span class="line">            payload: Custom XSS payload to test</span>
<span class="line">            method: HTTP method to use (GET, POST, etc.)</span>
<span class="line">            additional_args: Additional XSSer arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            XSS vulnerability scan results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        data = {</span>
<span class="line">            &quot;url&quot;: url,</span>
<span class="line">            &quot;payload&quot;: payload,</span>
<span class="line">            &quot;method&quot;: method,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/xsser&quot;, data)</span>
<span class="line"></span>
<span class="line">    @mcp.tool()</span>
<span class="line">    def autorecon_scan(targets: List[str] = None, target_file: str = &quot;&quot;, ports: str = &quot;&quot;, </span>
<span class="line">                      max_scans: str = &quot;50&quot;, output_dir: str = &quot;results&quot;, </span>
<span class="line">                      additional_args: str = &quot;&quot;) -&gt; Dict[str, Any]:</span>
<span class="line">        &quot;&quot;&quot;Execute AutoRecon automated reconnaissance tool.</span>
<span class="line">        </span>
<span class="line">        Args:</span>
<span class="line">            targets: List of target IPs, CIDR ranges, or hostnames</span>
<span class="line">            target_file: Path to file containing targets (one per line)</span>
<span class="line">            ports: Comma-separated list of ports/port ranges to scan</span>
<span class="line">            max_scans: Maximum number of concurrent scans (default: 50)</span>
<span class="line">            output_dir: Output directory for results (default: results)</span>
<span class="line">            additional_args: Additional AutoRecon arguments</span>
<span class="line">            </span>
<span class="line">        Returns:</span>
<span class="line">            Automated reconnaissance results</span>
<span class="line">        &quot;&quot;&quot;</span>
<span class="line">        if targets is None:</span>
<span class="line">            targets = []</span>
<span class="line">        </span>
<span class="line">        data = {</span>
<span class="line">            &quot;targets&quot;: targets,</span>
<span class="line">            &quot;target_file&quot;: target_file,</span>
<span class="line">            &quot;ports&quot;: ports,</span>
<span class="line">            &quot;max_scans&quot;: max_scans,</span>
<span class="line">            &quot;output_dir&quot;: output_dir,</span>
<span class="line">            &quot;additional_args&quot;: additional_args</span>
<span class="line">        }</span>
<span class="line">        return kali_client.safe_post(&quot;api/tools/autorecon&quot;, data)</span>
<span class="line"></span>
<span class="line">    return mcp</span>
<span class="line"></span>
<span class="line">def parse_args():</span>
<span class="line">    &quot;&quot;&quot;Parse command line arguments.&quot;&quot;&quot;</span>
<span class="line">    parser = argparse.ArgumentParser(description=&quot;Run the Kali MCP Client&quot;)</span>
<span class="line">    parser.add_argument(&quot;--server&quot;, type=str, default=DEFAULT_KALI_SERVER, </span>
<span class="line">                      help=f&quot;Kali API server URL (default: {DEFAULT_KALI_SERVER})&quot;)</span>
<span class="line">    parser.add_argument(&quot;--timeout&quot;, type=int, default=DEFAULT_REQUEST_TIMEOUT,</span>
<span class="line">                      help=f&quot;Request timeout in seconds (default: {DEFAULT_REQUEST_TIMEOUT})&quot;)</span>
<span class="line">    parser.add_argument(&quot;--debug&quot;, action=&quot;store_true&quot;, help=&quot;Enable debug logging&quot;)</span>
<span class="line">    return parser.parse_args()</span>
<span class="line"></span>
<span class="line">def main():</span>
<span class="line">    &quot;&quot;&quot;Main entry point for the MCP server.&quot;&quot;&quot;</span>
<span class="line">    args = parse_args()</span>
<span class="line">    </span>
<span class="line">    # Configure logging based on debug flag</span>
<span class="line">    if args.debug:</span>
<span class="line">        logger.setLevel(logging.DEBUG)</span>
<span class="line">        logger.debug(&quot;Debug logging enabled&quot;)</span>
<span class="line">    </span>
<span class="line">    # Initialize the Kali Tools client</span>
<span class="line">    kali_client = KaliToolsClient(args.server, args.timeout)</span>
<span class="line">    </span>
<span class="line">    # Check server health and log the result</span>
<span class="line">    health = kali_client.check_health()</span>
<span class="line">    if &quot;error&quot; in health:</span>
<span class="line">        logger.warning(f&quot;Unable to connect to Kali API server at {args.server}: {health[&#39;error&#39;]}&quot;)</span>
<span class="line">        logger.warning(&quot;MCP server will start, but tool execution may fail&quot;)</span>
<span class="line">    else:</span>
<span class="line">        logger.info(f&quot;Successfully connected to Kali API server at {args.server}&quot;)</span>
<span class="line">        logger.info(f&quot;Server health status: {health[&#39;status&#39;]}&quot;)</span>
<span class="line">        if not health.get(&quot;all_essential_tools_available&quot;, False):</span>
<span class="line">            logger.warning(&quot;Not all essential tools are available on the Kali server&quot;)</span>
<span class="line">            missing_tools = [tool for tool, available in health.get(&quot;tools_status&quot;, {}).items() if not available]</span>
<span class="line">            if missing_tools:</span>
<span class="line">                logger.warning(f&quot;Missing tools: {&#39;, &#39;.join(missing_tools)}&quot;)</span>
<span class="line">    </span>
<span class="line">    # Set up and run the MCP server</span>
<span class="line">    mcp = setup_mcp_server(kali_client)</span>
<span class="line">    logger.info(&quot;Starting Kali MCP server&quot;)</span>
<span class="line">    mcp.run()</span>
<span class="line"></span>
<span class="line">if __name__ == &quot;__main__&quot;:</span>
<span class="line">    main()</span>
<span class="line"></span>
<span class="line"></span></code></pre><div class="line-numbers" aria-hidden="true" style="counter-reset:line-number 0;"><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div><div class="line-number"></div></div></div>`,46)])])}const c=n(l,[["render",t]]),u=JSON.parse('{"path":"/misc/trae%20%E7%9A%84kali%20mcp%20%E9%85%8D%E7%BD%AE.html","title":"Trae Kali MCP 配置指南","lang":"en-US","frontmatter":{},"git":{},"filePathRelative":"misc/trae 的kali mcp 配置.md"}');export{c as comp,u as data};
