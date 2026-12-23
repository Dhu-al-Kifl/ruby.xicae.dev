import{n as e}from"./SoundManager.CVspJ_UI.js";function t(){try{let e=localStorage.getItem(`webcode_workspace_mode`);if(e===`cells`||e===`ide`)return e}catch{}return`ide`}var n=new class{state={executionStatus:`idle`,isDrawerOpen:!1,activeTool:null,activeSubTab:null,isTopMenuOpen:!1,isZen:!1,mode:t()};listeners=new Set;getState(){return{...this.state}}subscribe(e){return this.listeners.add(e),e(this.getState()),()=>this.listeners.delete(e)}notify(){let e=this.getState();this.listeners.forEach(t=>t(e))}setMode(e){if(this.state.mode!==e){this.state.mode=e;try{localStorage.setItem(`webcode_workspace_mode`,e)}catch{}this.notify(),typeof window<`u`&&window.dispatchEvent(new CustomEvent(`webcode:mode-changed`,{detail:{mode:e}}))}}toggleMode(){let e=this.state.mode===`ide`?`cells`:`ide`;return this.setMode(e),e}setTopMenu(e){this.state.isTopMenuOpen=e,this.notify()}openTool(e,t){this.state.isDrawerOpen=!0,this.state.activeTool=e,t&&(this.state.activeSubTab=t),this.notify()}toggleTool(e){this.state.isDrawerOpen&&this.state.activeTool===e?this.closeDrawer():this.openTool(e)}closeDrawer(){this.state.isDrawerOpen=!1,this.state.activeTool=null,this.state.activeSubTab=null,this.notify()}toggleZen(){this.state.isZen=!this.state.isZen,this.notify()}setExecutionStatus(e){this.state.executionStatus=e,this.notify()}};function r(e){return e==null?``:Array.isArray(e)?JSON.stringify(e):typeof e==`object`?`{`+Object.entries(e).map(([e,t])=>`"${e}"=>${t}`).join(`, `)+`}`:String(e)}function i(e,t){if(e=(e||``).trim(),!e)return``;if(e.startsWith(`"`)&&e.endsWith(`"`)||e.startsWith(`'`)&&e.endsWith(`'`))return e.slice(1,-1).replace(/#\{([^}]+)\}/g,(e,n)=>r(i(n.trim().replace(/@([a-zA-Z_]\w*)/g,`_this.$1`),t)));if(e.startsWith(`%w[`)&&e.endsWith(`]`))return e.slice(3,-1).trim().split(/\s+/).filter(Boolean);let n=e;n=n.replace(/\.map\s*\{\s*\|([a-zA-Z_]\w*)\|\s*([^}]+)\}/g,`.map(($1) => ($2))`),n=n.replace(/\.(?:select|filter)\s*\{\s*\|([a-zA-Z_]\w*)\|\s*([^}]+)\}/g,`.filter(($1) => ($2))`),n=n.replace(/\.reject\s*\{\s*\|([a-zA-Z_]\w*)\|\s*([^}]+)\}/g,`.filter(($1) => !($2))`),n=n.replace(/([a-zA-Z_]\w*)\.even\?/g,`($1 % 2 === 0)`),n=n.replace(/([a-zA-Z_]\w*)\.odd\?/g,`($1 % 2 !== 0)`),n.includes(`.to_h`)&&(n=n.replace(/(.+?)\.to_h\b/g,`Object.fromEntries($1)`));try{let e=Object.keys(t),r=e.map(e=>t[e]);return Function(...e,`return (${n})`)(...r)}catch{return t[e]===void 0?e:t[e]}}function a(e,t){let n=``,r={};for(let e of t||[]){let t=e.name.replace(/^(\.\/|\/)/,``);r[t]=e.content}let a=e.split(`
`),o=!1,s=``,c=[],l=[];for(let e=0;e<a.length;e++){let t=a[e].trim();if(!t||t.startsWith(`#`))continue;if(t.startsWith(`class `)){let o=t.slice(6).trim().split(/\s+/)[0],s=[],c=1;for(;++e<a.length;){let t=a[e].trim();if((t.startsWith(`class `)||t.startsWith(`def `))&&c++,t===`end`&&(c--,c===0))break;s.push(t)}let l={},u=``,d=[],f=[];for(let e of s)if(e.startsWith(`def `)){let t=e.slice(4).trim().match(/^([a-zA-Z_]\w*)(?:\(([^)]*)\))?/);t&&(u=t[1],d=t[2]?t[2].split(`,`).map(e=>e.trim()):[],f=[])}else e===`end`?u&&=(l[u]={args:[...d],body:[...f]},``):u&&f.push(e);class p{static new(...e){let t=new p;return l.initialize&&t._invoke(`initialize`,e),t}_invoke(e,t){let a=l[e];if(!a)return null;let o={...r,_this:this};for(let e=0;e<a.args.length;e++)o[a.args[e]]=t[e];let s=null;for(let e of a.body){let t=e.replace(/@([a-zA-Z_]\w*)/g,`_this.$1`);if(t.startsWith(`puts `))n+=i(t.slice(5),o)+`
`;else if(t.startsWith(`print `))n+=i(t.slice(6),o);else{let e=t.match(/^_this\.([a-zA-Z_]\w*)\s*=\s*(.+)$/);e?this[e[1]]=i(e[2],o):s=i(t,o)}}return s}}for(let e of Object.keys(l))e!==`initialize`&&(p.prototype[e]=function(...t){return this._invoke(e,t)});r[o]=p;continue}if(t.startsWith(`def `)){o=!0;let e=t.slice(4).trim().match(/^([a-zA-Z_]\w*)(?:\(([^)]*)\))?/);e&&(s=e[1],c=e[2]?e[2].split(`,`).map(e=>e.trim()):[]),l.length=0;continue}if(o){if(t===`end`){o=!1;let e=s,t=[...c],a=[...l];r[e]=(...e)=>{let o={...r};for(let n=0;n<t.length;n++)o[t[n]]=e[n];let s=null;for(let e of a){let t=e.trim();t.startsWith(`puts `)?n+=i(t.slice(5),o)+`
`:t.startsWith(`print `)?n+=i(t.slice(6),o):s=i(t,o)}return s}}else l.push(t);continue}let u=t.match(/^(.+?)\.each\s*(?:do\s*(?:\|([a-zA-Z_]\w*)\|)?)?(.*)$/);if(u){let t=i(u[1],r),o=u[2],s=[],c=u[3].trim();if(c.endsWith(`end`))s=[c.slice(0,-3).trim()];else if(c)s=[c];else for(;++e<a.length;){let t=a[e].trim();if(t===`end`)break;t&&s.push(t)}if(Array.isArray(t))for(let e of t){let t={...r};o&&(t[o]=e);for(let e of s)e.startsWith(`puts `)?n+=i(e.slice(5),t)+`
`:e.startsWith(`print `)?n+=i(e.slice(6),t):i(e,t)}continue}let d=t.match(/^(\d+)\.times\s*(?:do\s*(?:\|([a-zA-Z_]\w*)\|)?)?(.*)$/);if(d){let t=parseInt(d[1],10),o=d[2],s=[],c=d[3].trim();if(c.endsWith(`end`))s=[c.slice(0,-3).trim()];else if(c)s=[c];else for(;++e<a.length;){let t=a[e].trim();if(t===`end`)break;t&&s.push(t)}for(let e=0;e<t;e++){let t={...r};o&&(t[o]=e);for(let e of s)e.startsWith(`puts `)?n+=i(e.slice(5),t)+`
`:e.startsWith(`print `)?n+=i(e.slice(6),t):i(e,t)}continue}let f=t.match(/^([a-zA-Z_]\w*)\s*=\s*(.+)$/);if(f&&!t.startsWith(`puts `)&&!t.startsWith(`print `)&&!t.startsWith(`p `))r[f[1]]=i(f[2],r);else if(t.startsWith(`puts `))n+=i(t.slice(5),r)+`
`;else if(t.startsWith(`print `))n+=i(t.slice(6),r);else if(t.startsWith(`p `))n+=JSON.stringify(i(t.slice(2),r))+`
`;else{let e=t.match(/^([a-zA-Z_]\w*)\.([a-zA-Z_]\w*)(?:\(([^)]*)\))?$/);if(e&&r[e[1]]&&typeof r[e[1]][e[2]]==`function`){let t=e[3]?e[3].split(`,`).map(e=>i(e,r)):[];r[e[1]][e[2]](...t)}else i(t,r)}}return n}var o=new class{activeWorker=null;activeWorkerUrl=null;activeTimer=null;activeResolver=null;activeId=null;activeStartTime=0;activeStdout=``;async execute(e,t){let n=performance.now(),r=e.timeoutMs||15e3;return new Promise(i=>{this.activeResolver=i,this.activeId=e.id,this.activeStartTime=n,this.activeStdout=``;let o=new Blob([`
        if (typeof caches !== 'undefined') {
          var _origFetch = self.fetch.bind(self);
          self.fetch = async function(resource, init) {
            try {
              var cache = await caches.open('webcode-wasm-v1');
              var cached = await cache.match(resource);
              if (cached) return cached;
              var res = await _origFetch(resource, init);
              if (res && res.ok) {
                try {
                  var c2 = await caches.open('webcode-wasm-v1');
                  await c2.put(resource, res.clone());
                } catch(putErr) {}
              }
              return res;
            } catch(fetchErr) {
              try {
                var c3 = await caches.open('webcode-wasm-v1');
                var m = await c3.match(resource);
                if (m) return m;
              } catch(cErr) {}
              throw fetchErr;
            }
          };
        }

        var rubyVM = null;

        async function initRuby() {
          if (rubyVM) return rubyVM;
          importScripts('https://cdn.jsdelivr.net/npm/@ruby/wasm-wasi@2.6.2/dist/browser.umd.js');
          var rw = self['ruby-wasm-wasi'] || self.rubyWasm || self.rubyWasmModule || (typeof rubyWasm !== 'undefined' ? rubyWasm : null);
          if (!rw) throw new Error('Ruby WASM runtime global not found');
          var fetchPromise = fetch('https://cdn.jsdelivr.net/npm/@ruby/3.3-wasm-wasi@2.6.2/dist/ruby.wasm');
          var timeoutPromise = new Promise(function(_, reject) {
            setTimeout(function() { reject(new Error('WASM fetch timeout')); }, 30000);
          });
          var response = await Promise.race([fetchPromise, timeoutPromise]);
          if (!response.ok) throw new Error('Failed to fetch ruby.wasm binary (' + response.status + ')');
          var buffer = await response.arrayBuffer();
          var module = await WebAssembly.compile(buffer);
          rubyVM = await rw.DefaultRubyVM(module);
          return rubyVM;
        }

        self.onmessage = async function(e) {
          var code = e.data.code;
          var files = e.data.files || [];
          var vm = null;
          try {
            vm = await initRuby();
          } catch(initErr) {
            self.postMessage({ type: 'fallback', reason: initErr.message || String(initErr) });
            return;
          }

          try {
            vm.eval("require 'stringio'; $stdout = StringIO.new; $stderr = StringIO.new");
            for (var f = 0; f < files.length; f++) {
              var fn = files[f].name.replace(/^(\\.\\/|\\/)/, '');
              if (fn.endsWith('.rb')) {
                try {
                  vm.eval("File.write('" + fn + "', " + JSON.stringify(files[f].content) + ") rescue nil");
                } catch(fErr) {}
              }
            }
            try {
              vm.eval(code);
            } catch(execErr) {
              vm.eval("$stderr.puts " + JSON.stringify(execErr.message || String(execErr)));
            }

            var stdoutStr = vm.eval("$stdout.string").toString();
            var stderrStr = vm.eval("$stderr.string").toString();

            if (stdoutStr) self.postMessage({ type: 'stdout', chunk: stdoutStr });
            if (stderrStr) self.postMessage({ type: 'stderr', chunk: stderrStr });
            self.postMessage({ type: 'complete', success: !stderrStr });
          } catch(err) {
            self.postMessage({ type: 'stderr', chunk: (err.message || String(err)) + '\\n' });
            self.postMessage({ type: 'complete', success: false });
          }
        };
      `],{type:`application/javascript`}),s=URL.createObjectURL(o),c=new Worker(s);this.activeWorker=c,this.activeWorkerUrl=s;let l=``,u=``,d=!1,f=()=>{this.activeTimer&&=(clearTimeout(this.activeTimer),null),this.activeWorker===c&&(this.activeWorker=null),this.activeResolver=null,this.activeId=null;try{c.terminate()}catch{}if(this.activeWorkerUrl){try{URL.revokeObjectURL(this.activeWorkerUrl)}catch{}this.activeWorkerUrl=null}},p=()=>{try{let r=a(e.code,e.files);t?.({id:e.id,type:`stdout`,chunk:r}),i({id:e.id,success:!0,stdout:r,stderr:``,executionTimeMs:Math.round(performance.now()-n)})}catch(t){i({id:e.id,success:!1,stdout:``,stderr:`Ruby Error: ${t.message}\n`,executionTimeMs:Math.round(performance.now()-n)})}};this.activeTimer=setTimeout(()=>{d||(d=!0,f(),p())},r),c.onmessage=r=>{let a=r.data;a.type===`fallback`?d||(d=!0,f(),p()):a.type===`stdout`?(l+=a.chunk,this.activeStdout=l,t?.({id:e.id,type:`stdout`,chunk:a.chunk})):a.type===`stderr`?(u+=a.chunk,t?.({id:e.id,type:`stderr`,chunk:a.chunk})):a.type===`complete`&&!d&&(d=!0,f(),i({id:e.id,success:a.success,stdout:l,stderr:u,executionTimeMs:Math.round(performance.now()-n)}))},c.onerror=()=>{d||(d=!0,f(),p())},c.postMessage({code:e.code,files:e.files})})}abort(){if(this.activeTimer&&=(clearTimeout(this.activeTimer),null),this.activeWorkerUrl){try{URL.revokeObjectURL(this.activeWorkerUrl)}catch{}this.activeWorkerUrl=null}if(this.activeWorker){let e=this.activeResolver,t=this.activeId||`aborted`,n=Math.round(performance.now()-this.activeStartTime);try{this.activeWorker.terminate()}catch{}this.activeWorker=null,this.activeResolver=null,this.activeId=null,e?.({id:t,success:!1,stdout:this.activeStdout,stderr:`
[WebCode] Execution terminated (Stop ■).
`,executionTimeMs:n})}}},s=new class{activeRunner=null;async execute(t,n){let r=performance.now(),i=t.filename||`script.${t.language}`;if(!t.files||t.files.length===0)try{t.files=e.getFiles()}catch{}n?.({id:t.id,type:`stdout`,chunk:`› run ${i}\n`});try{return this.activeRunner=o,await o.execute(t,n)}catch(e){let i=e?.message||String(e);return n?.({id:t.id,type:`stderr`,chunk:i+`
`}),{id:t.id,success:!1,stdout:``,stderr:i+`
`,executionTimeMs:Math.round(performance.now()-r)}}finally{this.activeRunner=null}}async executePip(e,t,n){return{id:`pip`,success:!1,stdout:``,stderr:`pip is only available in the Python runtime.
`,executionTimeMs:0}}abort(){this.activeRunner?.abort?.(),this.activeRunner=null,n.setExecutionStatus(`idle`)}};export{n,s as t};