<?xml version="1.0" encoding="utf-8"?>
<xsl:stylesheet version="1.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
  <xsl:output method="html" version="5.0" encoding="UTF-8" indent="yes" />
  <xsl:template match="/">
    <html lang="zh-CN">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title><xsl:value-of select="/rss/channel/title" /> — RSS 磁带目录卡</title>
        <style>
          :root {
            --bg: #eaeef3;
            --card: #fafbfc;
            --elevated: #ffffff;
            --subtle: #e4e9ef;
            --ink: #111315;
            --ink-2: #3f454f;
            --muted: #656e7a;
            --faint: #8a94a2;
            --line: #d6dde6;
            --line-strong: #b4bdc9;
            --accent: #e05320;
          }
          @media (prefers-color-scheme: dark) {
            :root {
              --bg: #0c1016;
              --card: #121720;
              --elevated: #171e2a;
              --subtle: #1b2330;
              --ink: #eef2f6;
              --ink-2: #c0c8d4;
              --muted: #8c96a6;
              --faint: #677284;
              --line: #232c3a;
              --line-strong: #344154;
              --accent: #e05320;
            }
          }
          * { box-sizing: border-box; }
          body {
            margin: 0;
            padding: 32px 18px 64px;
            background: var(--bg);
            color: var(--ink);
            font-family: 'Instrument Sans', -apple-system, BlinkMacSystemFont, 'PingFang SC', 'Noto Sans SC', sans-serif;
            -webkit-font-smoothing: antialiased;
          }
          .wrap {
            max-width: 780px;
            margin: 0 auto;
          }
          .jcard {
            background: var(--card);
            border: 1px solid var(--line);
            border-radius: 14px;
            overflow: hidden;
            box-shadow: 0 20px 44px -24px rgba(12, 16, 24, 0.25);
          }
          .bezel {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: space-between;
            gap: 10px;
            padding: 12px 20px;
            border-bottom: 1px solid var(--line);
            background: var(--subtle);
            font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace;
            font-size: 11px;
            letter-spacing: 0.1em;
            color: var(--muted);
          }
          .bezel-left {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            color: var(--ink);
            font-weight: 600;
          }
          .dot {
            width: 7px;
            height: 7px;
            border-radius: 999px;
            background: var(--accent);
            box-shadow: 0 0 8px rgba(224, 83, 32, 0.55);
          }
          .hero {
            padding: 26px 22px 22px;
            border-bottom: 1px solid var(--line);
          }
          .kicker {
            font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace;
            font-size: 10.5px;
            letter-spacing: 0.14em;
            color: var(--accent);
            margin-bottom: 10px;
          }
          h1 {
            margin: 0;
            font-size: clamp(22px, 3.6vw, 30px);
            line-height: 1.2;
            letter-spacing: -0.025em;
          }
          .desc {
            margin: 10px 0 0;
            font-size: 14.5px;
            line-height: 1.65;
            color: var(--ink-2);
          }
          .explain {
            margin: 14px 0 0;
            padding: 10px 12px;
            border-radius: 8px;
            border: 1px dashed var(--line-strong);
            font-size: 13px;
            line-height: 1.6;
            color: var(--muted);
            background: var(--elevated);
          }
          .actions {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            gap: 8px;
            margin-top: 18px;
          }
          .btn {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            height: 34px;
            padding: 0 13px;
            border-radius: 7px;
            border: 1px solid var(--line-strong);
            background: var(--elevated);
            color: var(--ink);
            text-decoration: none;
            font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace;
            font-size: 11.5px;
            font-weight: 500;
            cursor: pointer;
            transition: border-color 140ms ease, transform 100ms ease;
          }
          .btn:hover { border-color: var(--ink); }
          .btn:active { transform: translateY(1px); }
          .btn-primary {
            background: var(--accent);
            border-color: var(--accent);
            color: #ffffff;
          }
          .btn-primary:hover { filter: brightness(0.95); border-color: var(--accent); }
          .feed-url {
            margin-top: 12px;
            font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace;
            font-size: 11.5px;
            color: var(--faint);
            word-break: break-all;
          }
          .list-head {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 11px 22px;
            border-bottom: 1px solid var(--line);
            font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace;
            font-size: 10.5px;
            letter-spacing: 0.12em;
            color: var(--muted);
          }
          .track {
            display: grid;
            grid-template-columns: 44px minmax(0, 1fr);
            gap: 6px 14px;
            padding: 18px 22px;
            border-bottom: 1px solid var(--line);
            text-decoration: none;
            color: inherit;
            transition: background-color 140ms ease;
          }
          .track:last-child { border-bottom: 0; }
          .track:hover { background: var(--elevated); }
          .idx {
            font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace;
            font-size: 12px;
            font-weight: 600;
            color: var(--faint);
            font-variant-numeric: tabular-nums;
            padding-top: 3px;
          }
          .track:hover .idx { color: var(--accent); }
          .title {
            margin: 0;
            font-size: 16px;
            font-weight: 600;
            line-height: 1.38;
            letter-spacing: -0.015em;
          }
          .track:hover .title { color: var(--accent); }
          .summary {
            margin: 6px 0 0;
            font-size: 13.5px;
            line-height: 1.62;
            color: var(--ink-2);
          }
          .meta {
            margin-top: 8px;
            font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace;
            font-size: 11px;
            color: var(--faint);
          }
          .foot {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            justify-content: space-between;
            gap: 10px;
            padding: 14px 22px;
            border-top: 1px solid var(--line);
            background: var(--subtle);
            font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace;
            font-size: 11px;
            color: var(--muted);
          }
          .foot a { color: var(--ink-2); text-decoration: none; }
          .foot a:hover { color: var(--accent); }
        </style>
      </head>
      <body>
        <div class="wrap">
          <div class="jcard">
            <div class="bezel">
              <span class="bezel-left">
                <span class="dot"></span>
                <span>LIZ FOLIO // RSS FEED</span>
              </span>
              <span>
                TAPE CATALOG · <xsl:value-of select="count(/rss/channel/item)" /> TRACKS
              </span>
            </div>

            <div class="hero">
              <div class="kicker">SIDE A · SYSTEMS / SIDE B · DESIGN &amp; AI</div>
              <h1><xsl:value-of select="/rss/channel/title" /></h1>
              <p class="desc"><xsl:value-of select="/rss/channel/description" /></p>
              <p class="explain">
                这是一个 <strong>RSS 订阅源</strong>。无需注册账号、无算法推荐：复制下方地址粘贴进
                Follow、Feedly、Inoreader、NetNewsWire 或 Reeder，即可第一时间收到新文章。
              </p>

              <div class="actions">
                <button type="button" id="copy-rss-btn" class="btn btn-primary">复制 RSS 地址</button>
                <a class="btn" href="https://app.follow.is/add?url=https%3A%2F%2Fkianattt.github.io%2Frss.xml" target="_blank" rel="noopener noreferrer">Follow ↗</a>
                <a class="btn" href="https://feedly.com/i/subscription/feed%2Fhttps%3A%2F%2Fkianattt.github.io%2Frss.xml" target="_blank" rel="noopener noreferrer">Feedly ↗</a>
                <a class="btn" href="https://www.inoreader.com/?add_feed=https%3A%2F%2Fkianattt.github.io%2Frss.xml" target="_blank" rel="noopener noreferrer">Inoreader ↗</a>
                <a class="btn" href="/subscribe">订阅页 →</a>
                <a class="btn" href="/">回到首页</a>
              </div>

              <div class="feed-url" id="feed-url-text">
                <xsl:value-of select="/rss/channel/link" />rss.xml
              </div>
            </div>

            <div class="list-head">
              <span>INDEX · ALL PUBLISHED ITEMS</span>
              <span>RSS 2.0</span>
            </div>

            <div>
              <xsl:for-each select="/rss/channel/item">
                <a class="track">
                  <xsl:attribute name="href">
                    <xsl:value-of select="link" />
                  </xsl:attribute>
                  <span class="idx">
                    <xsl:value-of select="format-number(position(), '00')" />
                  </span>
                  <div>
                    <h2 class="title"><xsl:value-of select="title" /></h2>
                    <xsl:if test="description">
                      <p class="summary"><xsl:value-of select="description" /></p>
                    </xsl:if>
                    <div class="meta">
                      <xsl:value-of select="pubDate" />
                    </div>
                  </div>
                </a>
              </xsl:for-each>
            </div>

            <div class="foot">
              <span>NO TRACKERS · DIRECT SIGNAL</span>
              <span>
                <a href="/">← 返回 Liz Folio</a>
              </span>
            </div>
          </div>
        </div>
        <script>
          (function () {
            var btn = document.getElementById('copy-rss-btn');
            if (!btn) return;
            var url = window.location.href;
            var urlEl = document.getElementById('feed-url-text');
            if (urlEl) urlEl.textContent = url;
            btn.addEventListener('click', function () {
              var done = function () {
                btn.textContent = 'COPIED ✓';
                window.setTimeout(function () {
                  btn.textContent = '复制 RSS 地址';
                }, 1600);
              };
              var failed = function () {
                btn.textContent = '复制失败，请手动复制下方地址';
              };
              if (navigator.clipboard &amp;&amp; navigator.clipboard.writeText) {
                navigator.clipboard.writeText(url).then(done, failed);
              } else {
                var ta = document.createElement('textarea');
                ta.value = url;
                document.body.appendChild(ta);
                ta.select();
                var copied = false;
                try { copied = document.execCommand('copy'); } catch (e) {}
                document.body.removeChild(ta);
                if (copied) done();
                else failed();
              }
            });
          })();
        </script>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
