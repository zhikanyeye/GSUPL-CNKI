// ==UserScript==
// @name         甘法大知网助手
// @namespace    local.gsupl.library
// @version      3.2.9
// @author       zhikanyeye
// @license      GPL-3.0-only
// @homepageURL  https://github.com/zhikanyeye/GSUPL-CNKI
// @supportURL   https://github.com/zhikanyeye/GSUPL-CNKI/issues
// @icon         data:image/png;base64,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
// @description  通过学校会话下载 PDF/CAJ 和批量 ZIP，勾选自动补全题录，生成引文、导出文件并查看期刊标签。
// @match        https://libvpnn.gsupl.edu.cn/*
// @match        https://*.cnki.net/kcms2/*
// @match        https://*.cnki.net/kcms/*
// @match        https://kns.cnki.net/*
// @match        https://kns8.cnki.net/*
// @match        https://www.cnki.net/*
// @match        https://navi.cnki.net/knavi/*
// @grant        GM_addValueChangeListener
// @grant        GM_openInTab
// @grant        GM_xmlhttpRequest
// @grant        GM_download
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_deleteValue
// @grant        GM_registerMenuCommand
// @connect      libvpnn.gsupl.edu.cn
// @connect      kns.cnki.net
// @connect      navi.cnki.net
// @run-at       document-idle
// @noframes
// ==/UserScript==

(() => {
  'use strict';
  const ICON = 'data:image/png;base64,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';
  const SCHOOL = 'https://libvpnn.gsupl.edu.cn';
  const BASE = SCHOOL + '/vpn/158/https/NNYHGLUDN3WXTLUPMW4A';
  const SCHOOL_PAGE = location.origin === SCHOOL;
  const KEY = 'gsupl.knsBase.v2';
  const TITLE = '.wx-tit h1,.brief h1,.doc-top h1,.doc-title h1';
  const OPERATE = 'ul.operate-btn,.operate-btn,#pdfDown,#cajDown,li.btn-dlpdf,li.btn-dlcaj';
  const KNS = /^\/(kcms2?\/|starter\/advanced(?:[/?;]|$)|res\/category\/(?:journal|dissertation)(?:[/?;]|$)|kns8s?\/)/i;
  const PROXY = /^(\/(?:vpn|rwt)\/\d+\/https?\/[a-z0-9._~-]+)(\/.*)$/i;
  const compact = s => String(s ?? '').normalize('NFKC').replace(/[\s\u200b\ufeff]+/g,'');
  const fail = (message, action) => { throw Object.assign(new Error(message), {action, userMessage:true}); };
  const parse = (value, base) => { try { return new URL(value,base); } catch { return null; } };
  const schoolURL = u => u?.origin === SCHOOL && !u.username && !u.password;
  function parts(value, base) {
    const url = parse(value,base);
    const pair = schoolURL(url) && url.pathname.match(PROXY);
    if (pair) return {base:SCHOOL + pair[1], path:pair[2], url};
  }
  function remember(base) {
    if (base && base !== GM_getValue(KEY,'')) GM_setValue(KEY,base);
  }
  function plainTitle(node, fallback='') {
    const copy=node?.cloneNode(true);
    copy?.querySelectorAll('script,style,sup,.icon,.tag,.mark,.label,[hidden],.btn,button,[aria-hidden=true]').forEach(el=>el.remove());
    copy?.querySelectorAll('span,a,i,em').forEach(el=>{
      if (/^(附视频|附音频|增强出版|网络首发|优先出版|在线首发|开放获取)$/.test(compact(el.textContent))) el.remove();
    });
    const text=copy?.textContent?.trim() || fallback;
    return text.replace(/\s+/g,' ').trim()
      .replace(/(?:[\s_·-]*[（(【\[]?\s*附\s*视\s*频\s*[）)】\]]?)+$/u,'').trim();
  }
  function title(doc) {
    const meta=doc.querySelector('meta[name="citation_title" i],meta[name="dc.title" i]')?.content;
    return plainTitle(doc.querySelector(TITLE)) || plainTitle(null,meta) || plainTitle(doc.querySelector('h1'));
  }
  function firstAuthor(doc) {
    const pick = s => (s||'').replace(/^\s*作者\s*[:：]\s*/,'').trim()
      .split(/[;；、，\n]|\s{2,}|,(?=[\u3400-\u9fff])/)[0].trim()
      .replace(/[\s\d,，*＊†‡¹²³⁴⁵⁶⁷⁸⁹⁰]+$/u,'');
    const meta=doc.querySelector('meta[name="citation_author" i],meta[name="dc.creator" i]');
    const region=doc.querySelector('#authorpart,.wx-tit .author,.wx-tit .authors,.doc-top .author,.brief .author,td.author,h3.author');
    const node=(region?.querySelector('a,.author-name')||region)?.cloneNode(true);
    node?.querySelectorAll('sup,script,style,.icon,.org,.affiliation,[hidden]').forEach(el=>el.remove());
    const name=pick(meta?.content)||pick(node?.textContent);
    return !name || name.length>60 || /附视频|作者简介|^作者$|作者单位|查看详情|^更多$/.test(name) ? '' : name;
  }
  function sameTitle(a,b) {
    // 比较完整题名，保留数字、正负号和副标题内容，不用关键词命中代替核对。
    const clean = s => compact(s).replace(/[\u00ad\u200c-\u200f\u2060]/g,'')
      .replace(/[★*＊]+$/g,'').replace(/[“”„]/g,'"').replace(/[‘’]/g,"'")
      .replace(/(?:[—–―⸺─]+|-{2,})/g,'—');
    return !!clean(a) && clean(a) === clean(b);
  }
  function matchesArticle(doc,expected) {
    const heading=title(doc);
    if (sameTitle(heading,expected)) return true;
    // 知网有时会把副标题拆在标题区的另一个元素里。
    const sub=plainTitle(doc.querySelector('.wx-tit .sub-title,.wx-tit .subtitle,.wx-tit h2.subtit,.doc-title .subtitle'));
    if (heading && sub && [heading+sub,heading+'——'+sub,heading+'：'+sub].some(t=>sameTitle(t,expected))) return true;
    const meta=doc.querySelector('meta[name="citation_title" i],meta[name="dc.title" i]')?.content;
    if (!meta || !sameTitle(plainTitle(null,meta),expected)) return false;
    const h=doc.querySelector(TITLE);
    if (!h) return true;
    // 元数据可补全省略的副标题，但不可覆盖一条与目标矛盾的主标题。
    const prefix=heading.replace(/(?:…+|\.{3})$/,'').trim();
    return !!prefix && (prefix!==heading ? compact(meta).startsWith(compact(prefix)) :
      [prefix+'——',prefix+'—',prefix+'：'].some(p=>compact(meta).startsWith(compact(p))));
  }
  function manual() {
    const input = window.prompt('粘贴从学校打开的任一知网论文地址，或学校版高级检索地址。仅保留代理前缀，问号后的参数可删去。');
    if (!input) return;
    const route = parts(input.trim());
    if (!route || !KNS.test(route.path)) {
      window.alert('需要以 https://libvpnn.gsupl.edu.cn/ 开头的学校版知网论文或高级检索地址。');
      return;
    }
    remember(route.base);
    window.alert('学校知网路径已记录，回到原论文点击下载即可。');
  }
  GM_registerMenuCommand('设置学校知网路径（自动识别失败时）',manual);
  GM_registerMenuCommand('清除已记录的知网路径',() => GM_deleteValue(KEY));

  // 首页、论文详情、文件请求是三个独立步骤。只输出固定分类和数字，不显示地址、票据和响应正文。
  function requireLogin(reason='登录页') {
    throw Object.assign(new Error('学校会话未验证，请在学校页面登录，返回后重新核验。'),
      {action:'login',userMessage:true,reason});
  }
  function hasPageContent(doc){
    return !!(doc.querySelector('#txt_SearchText') && doc.querySelector('#highSearch,.search-btn') ||
      doc.querySelector(TITLE) && doc.querySelector(OPERATE));
  }
  function hiddenWidget(node){
    if(node.closest('[hidden],[aria-hidden="true" i],template'))return true;
    for(let p=node;p;p=p.parentElement){
      const style=p.isConnected&&p.ownerDocument===document?getComputedStyle(p):p.style;
      if(style?.display==='none'||style?.visibility==='hidden')return true;
    }
    return false;
  }
  function loginForm(doc) {
    const content=hasPageContent(doc);
    for(const node of doc.querySelectorAll('#formLogin,input[type="password" i]')){
      // 有正文时排除明确隐藏的弹窗模板。不把没有正文的登录壳当作正常页面。
      if(content && hiddenWidget(node))continue;
      return true;
    }
    return false;
  }
  function loginReason(text,doc){
    if(!text)return '';
    const payload=text.trim();
    if(payload.startsWith('{')){
      try{
        const result=JSON.parse(payload);
        if(result?.loginRequired===true||[401,440].includes(Number(result?.code)))return '登录响应';
      }catch{if(/"loginRequired"\s*:\s*true/.test(payload))return '登录响应';}
    }
    const message=doc?doc.textContent:payload;
    if(/会话(?:已)?(?:超时|过期)[，,\s]*请重新登录/.test(message))return '会话超时';
    if(!doc)return /请先登录|登录后下载|请重新登录/.test(message)?'登录提示':'';
    if(loginForm(doc))return '登录表单';
    const heading=compact(doc.querySelector('title')?.textContent);
    if(/^(?:(?:请先|请重新|用户|统一身份认证|账号|学校|机构|知网|中国知网|系统)?登录|登录失效)(?:$|[-—_·|:：，]|页面?|系统|认证)/.test(heading)
       || (!doc.querySelector(TITLE)&&/^.{0,40}登录/.test(heading)))return '登录页';
    if(!doc.querySelector(OPERATE)&&/请先登录|登录后下载|请重新登录/.test(message))return '登录提示';
    return '';
  }
  function checkPage(url,status,text='') {
    const u=parse(url);
    if(!schoolURL(u))fail('响应离开学校代理，已停止。');
    const code=u.pathname.startsWith('/error/') ? u.searchParams.get('code') : '';
    const doc=text&&/<[a-z!]/i.test(text)?parseHTML(text):null;
    doc?.querySelectorAll('script,style,template,noscript').forEach(el=>el.remove());
    // 仅清理用于识别提示的离线副本，绝不改变网页上的表单、按钮或下载地址。
    if(doc&&hasPageContent(doc)){
      for(const el of doc.querySelectorAll('[hidden],[aria-hidden="true" i],[style]')){
        if(el.hasAttribute('hidden')||el.getAttribute('aria-hidden')?.toLowerCase()==='true'||
           el.style?.display==='none'||el.style?.visibility==='hidden')el.remove();
      }
    }
    const content=doc?.textContent||(!doc?text:'');
    if(['519','520','521','522'].includes(code)||status===429||/下载篇数超出限额|流量超出限额|访问过于频繁/.test(content))
      fail('学校或知网的下载额度、访问频次已受限，请按原站提示稍后使用。');
    if(/\/(?:verify|captcha|checkcode)(?:[./]|$)/i.test(u.pathname)||
        (!doc?.querySelector(TITLE)&&/安全验证|验证码|访问验证/.test(doc?.querySelector('title')?.textContent||''))||
        /请完成安全验证|请输入验证码|请滑动验证|请完成滑动验证/.test(content))
      fail('知网要求人工验证，请在学校版论文页完成验证。','article');
    if(status===403||code==='507')fail('学校或知网未授权此次访问，请核对机构权限。','article');
    if(['504','508'].includes(code))requireLogin('学校网关 '+code);
    if(status===401||status===440)requireLogin('请求被拒');
    if(/\/login(?:\.html)?\/?$/i.test(u.pathname))requireLogin('转到登录页');
    if(code||status<200||status>=300)fail('学校代理返回错误 '+(/^\d{3}$/.test(code)?code:status)+'，未保存文件。','article');
    const reason=loginReason(text,doc);
    if(reason)requireLogin(reason);
  }
  function stageError(e,stage,status){
    if(!e?.userMessage||e.stage)return e;
    const http=Number.isInteger(status)&&status>=100&&status<=599?' · HTTP '+status:'';
    e.stage=stage+http;
    if(stage!=='学校入口'&&e.action!=='login')e.message=e.stage+' · '+e.message;
    return e;
  }
  function checkedResponse(url,status,body,headers,stage,file){
    try{
      checkPage(url,status,file?'':body||'');
      if(stage==='论文详情'&&!/^\/kcms2?\//i.test(parts(url)?.path||'')){
        if(parse(url)?.pathname==='/')requireLogin('转到学校入口');
        fail('返回的是其他页面，未取得该篇详情。','article');
      }
      return {url,body,headers,status};
    }catch(e){throw stageError(e,stage,status);}
  }
  // 从暂停提示主动打开的学校详情页使用浏览器自身的同源会话。片段不含文献或账户信息，
  // 不会发给服务器，不表示已经授权，也不能触发文件下载。
  const continueHash='#gsupl-continue';
  const inSchoolTab=SCHOOL_PAGE && /^\/kcms2?\//i.test(parts(location.href)?.path||'') && location.hash===continueHash;
  function schoolPageLink(address){
    return /^\/kcms2?\//i.test(parts(address)?.path||'') ? address.split('#')[0]+continueHash : '';
  }
  async function browserRequest(url,ref,file,stage){
    const controller=new AbortController();
    const timer=setTimeout(()=>controller.abort(),file?150000:25000);
    try{
      const r=await fetch(url,{
        method:'GET',mode:'same-origin',credentials:'same-origin',cache:'no-store',redirect:'follow',
        signal:controller.signal,referrerPolicy:'same-origin',referrer:parts(ref)?ref:'',
        headers:{Accept:file?'*/*':'text/html,application/xhtml+xml'}
      });
      const body=file?await r.arrayBuffer():await r.text();
      return checkedResponse(r.url,r.status,body,'Content-Disposition: '+(r.headers.get('content-disposition')||''),stage,file);
    }catch(e){
      if(e?.userMessage)throw e;
      fail(stage+(controller.signal.aborted?' · 连接超时。':' · 学校页请求失败或跳转到其他站点，已停止。'));
    }finally{clearTimeout(timer);}
  }
  // 常规下载沿用原版油猴请求。仅探测受保护首页时禁用缓存，保留详情的原始地址和请求选项。
  function request(url, ref, file = false, probe = false) {
    if(!parts(url))fail('下载地址未经过学校代理，已停止。','article');
    const stage=file?'文件下载':url===HOME?'学校入口':'论文详情';
    if(inSchoolTab)return browserRequest(url,ref,file,stage);
    return new Promise((resolve,reject)=>{
      const stop=message=>reject(Object.assign(new Error(stage+' · '+message),{userMessage:true}));
      const headers = {Accept:file ? '*/*' : 'text/html,application/xhtml+xml'};
      if (ref && parts(ref)) headers.Referer = ref;
      GM_xmlhttpRequest({
        method:'GET', url, headers, ...(probe ? {nocache:true} : {}), anonymous:false, timeout:file ? 150000 : 25000,
        responseType:file ? 'arraybuffer' : 'text',
        onload:r=>{
          try{
            resolve(checkedResponse(r.finalUrl||url,r.status,file?r.response:r.responseText,r.responseHeaders||'',stage,file));
          }catch(e){reject(e);}
        },
        ontimeout:()=>stop('连接学校超时，请稍后手动再试。'),
        onabort:()=>stop('请求已取消。'),
        onerror:()=>stop('学校代理连接失败，请检查网络和油猴对学校站点的访问权限。')
      });
    });
  }
  function parseHTML(html) {
    const tmp = document.implementation.createHTMLDocument('').createElement('template');
    tmp.innerHTML = html;
    return tmp.content;
  }
  function baseForKns() {
    const cached = GM_getValue(KEY,'');
    return cached && parts(cached + '/')?.base === cached ? cached : BASE;
  }
  function formatOf(a) {
    const label = compact([a.textContent,a.title,a.getAttribute('aria-label')].join(' '));
    if (/付费|支付|购买|充值|我是作者|章节下载|目录下载|批量|助手|阅读器|导出|客户端|￥|¥/.test(label)
        || a.closest('[disabled],[aria-disabled=true],.disabled,#divCnkiHelper,.div-dl-helper,#gs-cnki-v2')) return '';
    if (/PDF(?:全文)?下载|下载PDF/i.test(label)) return 'PDF';
    if (/CAJ(?:全文)?下载|下载CAJ/i.test(label)) return 'CAJ';
    // 部分学位论文的两个链接共用 cajDown，先看按钮所在的列表项。
    if (a.closest('.btn-dlpdf') || a.id === 'pdfDown') return 'PDF';
    if (a.closest('.btn-dlcaj') || a.id === 'cajDown') return 'CAJ';
    return '';
  }
  function controls(doc) {
    return [...doc.querySelectorAll('.operate-btn a,.operate-btn button,a#pdfDown,a#cajDown,.btn-dlpdf a,.btn-dlcaj a,.other-btns a')];
  }
  function resolveLink(a, source) {
    if (!a) return '';
    const raw = (a.getAttribute('href') || a.getAttribute('data-href') || '').trim();
    const info = parts(source);
    if (!info || !raw || /^(?:#|javascript:|data:|blob:)/i.test(raw)) return '';
    let url = parse(raw,source);
    if (!url || url.username || url.password) return '';
    if (url.hostname === 'kns.cnki.net' && /^https?:$/.test(url.protocol) && KNS.test(info.path))
      url = parse(info.base + url.pathname + url.search);
    else if (/^\/(?!\/|vpn\/|rwt\/)/i.test(raw) && /^\/(?:kcms2?|kns8s?|download)\//i.test(raw))
      url = parse(info.base + raw);
    if (!parts(url?.href) || url.href.split('#')[0] === source.split('#')[0] ||
        /\/(?:pay|checkout|purchase|recharge|submitorder)(?:\/|$|\.)/i.test(url.pathname)) return '';
    return url.href;
  }
  function fileLink(doc, source, fmt) {
    for (const a of controls(doc)) {
      if (formatOf(a) !== fmt) continue;
      const link = resolveLink(a,source);
      if (link) return link;
    }
    return '';
  }
  function filename(name,ext,author='') {
    const clean=s=>s.replace(/[<>:"/\\|?*\x00-\x1f]/g,'_').replace(/[. ]+$/,'');
    const suffix=clean(author) ? '_'+clean(author) : '';
    const safe=clean(name.slice(0,110-suffix.length));
    return (safe || '知网论文') + suffix + '.' + ext.toLowerCase();
  }
  async function saveFile(data, label, fallback) {
    // 直接交给浏览器下载。部分油猴版本不会为 Blob URL 触发 GM_download 回调。
    const url = URL.createObjectURL(data);
    const link = document.createElement('a');
    link.href = url;
    link.download = label;
    link.hidden = true;
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
    return true;
  }
  function fileType(bytes,headers) {
    if (!bytes || bytes.byteLength < 16) return '';
    const head = new TextDecoder('latin1').decode(bytes.slice(0,1024));
    if (/^\s*%PDF-\d\./.test(head)) return 'PDF';
    if (/^(CAJ|HN\x00|NH\x00|KDH|TEB)/.test(head)) return 'CAJ';
    if (/Content-Disposition:[^\r\n]*\.caj\b/i.test(headers) && head.includes('\x00') && !/^\s*[<{\[]/.test(head)) return 'CAJ';
    return '';
  }
  async function fetchFile(link,source,fmt,expected=title(document)) {
    let ref = source;
    for (let pass=0; pass<2; pass++) {
      const result = await request(link,ref,true);
      const bytes = result.body;
      if (!bytes?.byteLength) fail('知网返回了空文件，未保存。','article');
      const type = fileType(bytes,result.headers);
      if (type && type !== fmt) fail('知网返回了 ' + type + '，与所选格式不符，未保存。请改选 ' + type + '。');
      if (type) return bytes;
      const text = new TextDecoder().decode(bytes.slice(0,500000));
      try{checkPage(result.url,result.status,text);}
      catch(e){throw stageError(e,'文件下载',result.status);}
      if (/支付金额|立即支付|确认支付|立即购买|余额不足|订单支付|付费下载|暂无下载权限|无下载权限|未订购/.test(text))
        fail('当前机构权限未提供直接下载，未提交订单。','article');
      if (/请输入验证码|请先登录|登录后下载|滑动验证|安全验证|来源应用不正确/.test(text))
        fail('知网要求登录或验证，未保存网页。','article');
      if (!pass && /<html|<!doctype|<a\s/i.test(text)) {
        const page = parseHTML(text);
        if (title(page) && page.querySelector(TITLE) && !sameTitle(title(page),expected)) fail('中间页题名不一致，已停止。');
        const next = fileLink(page,result.url,fmt);
        if (next && next !== result.url && next !== link) { ref=result.url; link=next; continue; }
      }
      fail('收到的不是可识别的 ' + fmt + ' 文件，未保存。请检查学校版原页。','article');
    }
  }

  // 点击时才请求学校版同一详情，沿用当前文献参数，不按题名搜索。
  let busy = false;
  let bar,root,buttons,message,more,singleSaves;
  // 原页链接只启动一次只读回查。回查不会保存、缓存或重放任何文件请求。
  let singleReturn=null;
  function watchSingleLink(address,fmt,name,original){
    if(more.hidden||!schoolPageLink(address))return;
    more.href=schoolPageLink(address);
    more.onclick=e=>{
      if(e.isTrusted)singleReturn={address,fmt,name,original,ready:false};
    };
  }
  async function checkSingleReturn(){
    if(!singleReturn?.ready||document.hidden||busy||inflight)return;
    const {address,fmt,name,original}=singleReturn;
    singleReturn=null;
    const same=()=>location.href===original&&sameTitle(name,title(document));
    if(!same()){status('当前论文已变化，请重新选择。');return;}
    busy=true;
    status('正在重新核对这篇论文…');
    try{
      if(!await verify()||!same())return;
      const page=await request(address);
      if(!same())return;
      const doc=parseHTML(page.body);
      if(!matchesArticle(doc,name))fail('论文详情 · 返回的题名不一致，已停止。');
      if(!fileLink(doc,page.url,fmt))fail('论文详情 · 未找到可用的 '+fmt+' 链接，请以学校页提示为准。');
      status('已核对同一篇论文和 '+fmt+' 链接，未自动下载。已在学校页保存的无需再点。');
    }catch(e){
      e=await confirmAccessError(e);
      if(same()&&authState==='ok'){
        status(describe(e),e?.action,address);
        watchSingleLink(address,fmt,name,original);
      }
    }finally{
      if(!same()&&authState==='ok')status('当前论文已变化，请重新选择。');
      busy=false;
      paintAuth();
    }
  }
  function status(text,action='',address='') {
    singleReturn=null;
    more.onclick=null;
    message.textContent = text;
    more.hidden = true;
    more.removeAttribute('href');
    if (action === 'login' || (action === 'article' && schoolPageLink(address) && !inSchoolTab)) {
      more.href = action === 'login' ? SCHOOL+'/' : address;
      more.textContent = action === 'login' ? '登录学校' : '在学校页继续';
      more.hidden = false;
    }
  }
  async function download(fmt) {
    if (busy || authState!=='ok') return;
    const original = location.href;
    const name = title(document);
    if (!name) return status('尚未识别题名，请等详情页加载完成。');
    busy = true;
    buttons.forEach(b => { b.disabled = true; });
    let address = '';
    try {
      status('正在核验学校会话…');
      if (!(await verify())) return;
      let doc = document;
      if (SCHOOL_PAGE) {
        address = original.split('#')[0];
        if(loginForm(document))requireLogin('登录表单');
      } else {
        if (!/^\/kcms2?\//i.test(location.pathname)) fail('当前地址不是知网论文详情链接。');
        address = baseForKns() + location.pathname + location.search;
        status('正在核对学校版论文…');
        const page = await request(address);
        address = page.url;
        doc = parseHTML(page.body);
        const remote = title(doc);
        if (!remote) fail('论文详情 · 未找到可核对的题名。','article');
        if (!matchesArticle(doc,name)) fail('学校版与当前论文题名不一致，已停止。','article');
      }
      const same = () => original === location.href && sameTitle(name,title(document));
      if (!same()) fail('当前论文已变化，已停止。');
      const link = fileLink(doc,address,fmt);
      if (!link) {
        const other = fmt === 'PDF' ? 'CAJ' : 'PDF';
        fail('学校版未提供可直接获取的 ' + fmt + ' 链接。' +
          (fileLink(doc,address,other) ? '可选择 ' + other + '。' : '请查看原站权限或验证提示。'),'article');
      }
      status('正在下载 ' + fmt + '…');
      const bytes = await fetchFile(link,address,fmt);
      if (!same()) fail('当前论文已变化，未保存。');
      status('正在保存 ' + fmt + '…');
      const data = new Blob([bytes],{type:fmt === 'PDF' ? 'application/pdf' : 'application/octet-stream'});
      const saved = await saveFile(data,filename(name,fmt,firstAuthor(doc)||firstAuthor(document)),singleSaves);
      status(saved ? fmt + ' 已保存，可按 Ctrl+J 查看。' : fmt + ' 已取回，请点击下方链接手动保存。');
    } catch (err) {
      err=await confirmAccessError(err);
      if(err?.action==='school'||err?.action==='blocked')return;
      status(describe(err),err?.action,address);
      watchSingleLink(address,fmt,name,original);
    } finally {
      setTimeout(() => {
        busy = false;
        paintAuth();
      },900);
    }
  }
  function makeBar() {
    bar = document.createElement('div');
    bar.id = 'gs-cnki-v2';
    bar.style.cssText='display:block!important;clear:both!important;width:100%!important;margin:0 auto 12px!important;position:relative!important;float:none!important';
    root = bar.attachShadow({mode:'open'});
    function add(tag,parent,text='') {
      const el=document.createElement(tag);
      el.textContent=text;
      parent.appendChild(el);
      return el;
    }
    add('style',root,[
      ':host{font:14px/1.55 "Microsoft YaHei",system-ui,sans-serif;text-align:center;color:#23475b}',
      'section{display:flex;gap:10px;align-items:center;justify-content:center;flex-wrap:wrap;padding:3px 0}',
      'button{display:inline-flex;align-items:center;justify-content:center;gap:8px;border:0;border-radius:6px;padding:0 18px;min-height:40px;background:#09654f;color:#fff;cursor:pointer;font:600 16px/1.3 "Microsoft YaHei",system-ui,sans-serif}',
      'button+button:not(.auth){background:#185fae}button:hover{filter:brightness(1.12)}button:disabled{cursor:wait;opacity:.62}',
      'button:focus-visible,a:focus-visible{outline:3px solid #66afee;outline-offset:2px}',
      'p{margin:4px 0 0;font:14px/1.6 "Microsoft YaHei",system-ui,sans-serif;color:#254e64;text-align:center}p:empty{display:none}',
      'a{font:600 14px/1.6 "Microsoft YaHei",system-ui,sans-serif;color:#095ab3;text-decoration:underline}a[hidden]{display:none}'+saveCSS
    ].join(''));
    add('style',root,authCSS);
    const row=add('section',root);
    buttons=['PDF','CAJ'].map(fmt => {
      const b=add('button',row);
      b.type='button';
      b.title='通过甘肃政法大学图书馆下载当前论文';
      const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
      svg.setAttribute('viewBox','0 0 24 24');
      svg.setAttribute('width','19'); svg.setAttribute('height','19');
      svg.setAttribute('aria-hidden','true');
      const path=document.createElementNS(svg.namespaceURI,'path');
      path.setAttribute('d','M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5');
      path.setAttribute('fill','none'); path.setAttribute('stroke','currentColor');
      path.setAttribute('stroke-width','2');path.setAttribute('stroke-linecap','round');
      svg.append(path);b.append(svg);
      add('span',b,'下载 '+fmt);
      b.addEventListener('click',e => {
        e.preventDefault();e.stopPropagation();
        if (e.isTrusted) download(fmt);
      });
      return b;
    });
    authButton(row);
    if(inSchoolTab){
      schoolHint=add('span',row,'已在学校页，可在这里选择 PDF 或 CAJ。');
      schoolHint.hidden=true;
    }
    message=add('p',root);
    message.setAttribute('role','status');
    more=add('a',root);
    more.target='_blank'; more.rel='noopener noreferrer'; more.hidden=true;
    singleSaves=add('div',root);
  }
  function mount() {
    const point=document.querySelector(OPERATE);
    if (!point || !title(document)) return;
    const anchor=point.closest('.operate-btn') || point.closest('ul') || point.closest('li') || point;
    if (!bar) makeBar();
    if (anchor.previousElementSibling !== bar) anchor.before(bar);
  }

  // 只有学校受保护首页的实时响应决定学校会话。论文详情或文件的登录响应只会暂停当篇。
  let promptedForLogin=false,resumeAfterLogin=false;
  async function confirmAccessError(error){
    if(error?.action!=='login')return error;
    const step=error.stage||'论文详情';
    const reason=error.reason||'需要身份确认';
    if(await verify()){
      const hint=inSchoolTab?'学校页仍未返回所需内容，请查看原站提示。':'请在学校页查看该篇的访问提示。';
      return Object.assign(new Error(step+' · '+reason+'。'+hint),
        {action:'article',userMessage:true,checkArticle:true});
    }
    return Object.assign(new Error(authNote),{action:authState==='login'?'school':'blocked',userMessage:true});
  }
  function resumeSchoolCheck(){
    if(!resumeAfterLogin||busy||inflight||document.hidden)return;
    resumeAfterLogin=false;
    if(authState==='login'||authState==='blocked')queueMicrotask(()=>{
      if(!busy&&!inflight&&!document.hidden&&['login','blocked'].includes(authState))verify();
    });
  }
  // 由学校代理实时判断会话。只认受保护的知网首页，不用本地标志代替认证。
  const HOME = SCHOOL + '/vpn/158/https/P75YPLUDN3WXTLUPMW4A/';
  let authState='idle', authNote='', inflight, lastCheck=0, authLink,schoolHint;
  const describe = e => e?.userMessage ? e.message : '请求失败，请检查网络和油猴站点权限。';
  function paintAuth() {
    if (authLink) {
      authLink.textContent = ({idle:'核验学校会话',ok:'学校入口已核验',pending:'正在核验'})[authState] || '重新核验';
      authLink.title = authNote;
      authLink.dataset.state=authState;
      authLink.disabled=authState==='pending' || busy;
    }
    if (buttons) buttons.forEach(b=>{b.disabled=busy||authState!=='ok';});
    if(schoolHint)schoolHint.hidden=authState!=='ok'||busy||!!message.textContent;
    refreshBatch();
    resumeSchoolCheck();
    if(singleReturn?.ready&&!busy&&!inflight)queueMicrotask(checkSingleReturn);
  }
  function askLogin() {
    if(promptedForLogin)return;
    promptedForLogin=true;
    // 登录页始终由学校提供。时间戳仅用于防止多个标签同时弹出登录窗口。
    const key='gsupl.lastLoginWindow';
    if (Date.now()-Number(GM_getValue(key,0))<90000) return;
    GM_setValue(key,Date.now());
    GM_openInTab(SCHOOL+'/',{active:true,insert:true,setParent:true});
  }
  function invalidate(e) {
    authState=e?.action==='login' ? 'login' : 'blocked';
    authNote=authState==='login'&&promptedForLogin&&e.message.startsWith('学校会话未验证')?
      '学校代理仍要求登录。若已登录，请在同一浏览器从学校入口打开知网，再切回本页核验。':describe(e);
    paintAuth();
    if (bar) status(authNote,authState==='login'?'login':'');
    if (authState==='login') askLogin();
  }
  async function checkSchoolHome() {
    const r=await request(HOME,undefined,false,true);
    const doc=parseHTML(r.body);
    if (loginForm(doc) || parse(r.url)?.pathname==='/') requireLogin();
    if (parts(r.url)?.base !== HOME.slice(0,-1) || !doc.querySelector('#txt_SearchText') ||
        !doc.querySelector('#highSearch,.search-btn') || !/中国知网|CNKI/i.test(r.body))
      fail('学校入口未返回可确认的知网页面，已暂停。请检查学校入口后重新核验。');
  }
  function verify() {
    if (inflight) return inflight;
    const recentlyVerified=authState==='ok'&&Date.now()-lastCheck<60000;
    authState='pending';
    authNote='正在核验学校会话…';
    paintAuth();
    inflight=(async()=>{
      try {
        try{await checkSchoolHome();}
        catch(error){
          // 短时间内两次结果冲突时，只复查首页一次。等待时禁止下载，绝不重发文件请求。
          if(error?.action!=='login'||!recentlyVerified)throw error;
          await new Promise(resolve=>setTimeout(resolve,350));
          await checkSchoolHome();
        }
        authState='ok';
        promptedForLogin=false;
        resumeAfterLogin=false;
        authNote='学校入口已通过，单篇权限由原站决定。点击可重新核验。';
        if(bar && (!busy&&more.hidden||!more.hidden&&more.textContent==='登录学校')) status('');
        return true;
      } catch(e) {
        invalidate(e);
        return false;
      } finally {
        lastCheck=Date.now();
        inflight=null;
        paintAuth();
      }
    })();
    return inflight;
  }
  function watchAuth(checkNow) {
    if (checkNow) verify();
    let leftDuringCheck=false;
    const resume=()=>{
      if(document.hidden){leftDuringCheck=!!inflight;return;}
      if(singleReturn){singleReturn.ready=true;checkSingleReturn();return;}
      if(authState==='idle')return;
      if(busy||inflight){
        if(leftDuringCheck||['login','blocked'].includes(authState))resumeAfterLogin=true;
        leftDuringCheck=false;
        return;
      }
      leftDuringCheck=false;
      if(authState!=='ok'||Date.now()-lastCheck>60000)verify();
    };
    window.addEventListener('focus',resume);
    document.addEventListener('visibilitychange',resume);
    window.addEventListener('pageshow',e=>{if(e.persisted) resume();});
  }
  function add(tag,parent,text='',cls='') {
    const el=document.createElement(tag);
    el.textContent=text;
    if(cls) el.className=cls;
    parent.appendChild(el);
    return el;
  }
  function authButton(parent) {
    authLink=add('button',parent,'正在核验','auth');
    authLink.type='button';
    authLink.onclick=e=>{if(e.isTrusted&&!busy) verify();};
  }
  const authCSS='.auth{display:inline-flex;align-items:center;gap:6px;background:#edf7f1;color:#11664b;font:500 12px/1.5 "Microsoft YaHei",sans-serif;padding:5px 10px;border:0;border-radius:30px;min-height:0;cursor:pointer}.auth:before{content:"";width:7px;height:7px;border-radius:50%;background:currentColor}.auth:not([data-state="ok"]){background:#fff5df;color:#92641d}.auth:disabled{opacity:1;cursor:default}';
  const saveCSS='.save-option{display:flex;align-items:center;justify-content:center;gap:8px;padding:4px 12px;overflow-wrap:anywhere}.save-option a{margin:0}.save-option button{min-height:0;padding:3px 8px;font-size:12px}';

  // 本地 ZIP（存储模式）。PDF/CAJ 通常已经压缩，无需把文献上传给打包服务。
  function zip(items) {
    const enc=new TextEncoder(), chunks=[], index=[];
    const table=Uint32Array.from({length:256},(_,n)=>{
      for(let i=0;i<8;i++) n=(n>>>1)^((n&1)?0xedb88320:0);
      return n;
    });
    const header=fields=>{
      const v=new DataView(new ArrayBuffer(fields.reduce((s,a)=>s+a[0],0)));
      let i=0;
      for(const [len,value] of fields){
        if(len===2) v.setUint16(i,value,true); else v.setUint32(i,value,true);
        i+=len;
      }
      return v.buffer;
    };
    let offset=0, size=0;
    const d=new Date(), day=((d.getFullYear()-1980)<<9)|((d.getMonth()+1)<<5)|d.getDate();
    const time=(d.getHours()<<11)|(d.getMinutes()<<5)|(d.getSeconds()>>1);
    items.forEach(({name,bytes},idx)=>{
      const file=enc.encode(String(idx+1).padStart(2,'0')+' '+name);
      const data=new Uint8Array(bytes);
      let crc=0xffffffff;
      for(let i=0;i<data.length;i++) crc=(crc>>>8)^table[(crc^data[i])&255];
      const common=[[2,20],[2,2048],[2,0],[2,time],[2,day],[4,crc^0xffffffff],[4,data.length],[4,data.length],[2,file.length],[2,0]];
      const local=header([[4,0x04034b50],...common]);
      const central=header([[4,0x02014b50],[2,20],...common,[2,0],[2,0],[2,0],[4,0],[4,offset]]);
      chunks.push(local,file,data);
      index.push(central,file);
      offset+=local.byteLength+file.length+data.length;
      size+=central.byteLength+file.length;
    });
    return new Blob([...chunks,...index,header([[4,0x06054b50],[2,0],[2,0],[2,items.length],[2,items.length],[4,size],[4,offset],[2,0]])],{type:'application/zip'});
  }
  let manager, panel, trigger, summary, list, format, start, cancel, allBox, authText, loginLink, log, progress;
  let rows=[], stopped=false, batchStartURL, initialized=false, batchSaves;
  const current = SCHOOL_PAGE ? parts(location.href)?.path : location.pathname;
  const isDetail=/^\/kcms2?\//i.test(current||'');
  let sortKey='', descending=true, infoButton;
  const headButtons=new Map();
  const columns={
    authors:['.author,.authors,.author-list,.author-name,.authorName',/^(?:作者|作者姓名|责任者|著者)$/],
    source:['.source,.journal,.source-name,.sourceName,.journal-name,.sourcename,.unit',/^(?:文献来源|来源|来源期刊|来源名称|刊名|期刊|期刊名称|报纸名称|会议名称|授予单位|学位授予单位|出版单位|学校)$/],
    date:['.date,.pubdate,.pub-date,.publish-time,.publishDate,.pubtime,.publishTime,.year,time[datetime]',/^(?:日期|时间|发表日期|发表时间|出版时间|出版日期|公开时间|发布时间|学位年度|发表年度|年度|年份|年)$/],
    quote:['.quote,.cited,.cite-count,.citation-count,.cited-count,.citedCount,.quote-count,.quoteCount',/^(?:被引|引用|他引)(?:量|频次|频率|数|次数|次|文献数)?$/],
    downloads:['.download,.download-count,.down-count,.downloadCount,.downloads,.downCount',/^下载(?:量|频次|数|次数|次)?$/],
    keywords:['.keywords,.keyword',/^(关键词|关键字)$/],
    level:['.journalType,.journal-type,.journal-level,.source-level',/^(期刊等级|期刊级别|期刊类别)$/],
    kind:['.data,.doctype,.doc-type,.dbname,.database,.source-type,.resource-type',/^(?:文献类型|来源类别|资料类型|类型|资源类型|来源数据库|数据库|资源类别)$/],
    volume:['.volume,.vol',/^(?:卷|卷号)$/],
    issue:['.issue,.period',/^(?:期|期次|期号)$/],
    pages:['.pages,.page-range,.pageRange',/^(?:页码|起止页码|页码范围)$/],
    doi:['.doi,[data-doi]',/^DOI$/i]
  };
  const tidy=v=>String(v??'').replace(/[\u200b-\u200f\u202a-\u202e\u2066-\u2069\ufeff]/g,'').replace(/\s+/g,' ').trim();
  const meaningful=v=>! /^(?:[-—–~]+|暂无(?:数据)?|加载中[.…]*|null|undefined|N\/A)$/i.test(tidy(v))?tidy(v):'';
  const stripLabel=v=>tidy(v).replace(/^(?:作者|著者|关键词|文献来源|来源期刊|来源|刊名|学位授予单位|出版单位|发表日期|发表时间|出版时间|出版日期|年份|日期|文献类型|数据库|类型|页码|卷号|期号)\s*[：:]\s*/,'');
  const headingKey=s=>compact(s).replace(/(?:点击|按此|升序|降序|排序|从高到低|从低到高).*$/,'').replace(/[▼▲⇅↑↓↕△▽▴▾⇧⇩⇵:：*]|\((?:篇|次|年|含网络首发)\)/g,'');
  function cellText(el) {
    if(!el) return '';
    if(!el.childElementCount) return tidy(el.textContent);
    const copy=el.cloneNode(true);
    copy.querySelectorAll('script,style,sup,svg,[hidden],[aria-hidden=true],.sort-icon,.icon,.tooltip,[style*="display:none"],[style*="display: none"]').forEach(n=>n.remove());
    return tidy(copy.textContent);
  }
  function metric(value) {
    const m=compact(value).replace(/,/g,'').match(/^(?:总|累计)?(?:被引|下载|引用)?(?:次数|数|量|频次)?[:：]?\(?(\d+(?:\.\d+)?)(万|亿)?(?:次|篇)?\)?$/);
    return m ? Math.round(Number(m[1])*(m[2]==='万'?10000:m[2]==='亿'?100000000:1)) : null;
  }
  function dateKey(value){
    const m=compact(value).match(/((?:19|20)\d{2})(?:[-./年](\d{1,2})(?:[-./月](\d{1,2}))?)?/);
    return m ? +m[1]*10000+Number(m[2]||0)*100+Number(m[3]||0) : null;
  }
  function groupText(el) {
    if(!el) return '';
    const links=Array.from(el.querySelectorAll('a'),cellText).map(t=>t.replace(/[；;、]+$/,'')).filter(t=>t&&!/^(更多|展开|收起|查看全部)$/.test(t));
    const full=stripLabel(cellText(el));
    return (links.length>1 ? links.join('、')+(/等$/.test(full)&&!links.includes('等')?'、等':'') : full).replace(/[;；]\s*/g,'、').replace(/、$/,'');
  }
  const columnFor=s=>Object.keys(columns).find(k=>columns[k][1].test(headingKey(s)));
  function indexHeaders(table) {
    const out={};
    if(!table) return out;
    const lines=table.tHead?.rows?.length ? Array.from(table.tHead.rows) : Array.from(table.querySelectorAll('tr:has(th)')).slice(0,3);
    const occupied=[];
    lines.forEach((line,y)=>{
      let x=0;
      for(const c of line.cells) {
        while(occupied[x]>y) x++;
        const span=c.colSpan||1;
        const key=columnFor(cellText(c))||columnFor(c.title)||columnFor(c.getAttribute('aria-label'));
        if(key&&span===1) out[key]=x;
        for(let j=0;j<span;j++) occupied[x++]=y+(c.rowSpan||1);
      }
    });
    return out;
  }
  function cellValue(el,key) {
    if(!el) return '';
    const val=cellText(el);
    const alt=el.getAttribute('title')||el.getAttribute('aria-label')||el.querySelector('[title]')?.title||'';
    if(key==='quote'||key==='downloads'){
      const samples=[el.dataset.count,el.querySelector('[data-count]')?.dataset.count,val,alt,el.dataset.value,el.querySelector('a,span')?.textContent];
      const n=samples.map(metric).find(n=>n!==null);
      return n==null?'':String(n);
    }
    if(key==='date'){
      return [val,alt,el.getAttribute('datetime'),el.dataset.date,el.querySelector('time')?.dateTime]
        .map(t=>tidy(t).match(/(?:19|20)\d{2}(?:\s*[-./年]\s*\d{1,2}(?:\s*[-./月]\s*\d{1,2}日?)?)?/)?.[0]).find(Boolean)||'';
    }
    if(key==='doi') return cleanDOI(el.dataset.doi)||cleanDOI(val)||cleanDOI(alt)||cleanDOI((el.closest('a')||el.querySelector('a'))?.getAttribute('href'));
    if(key==='authors'||key==='keywords') return meaningful(groupText(el)||stripLabel(alt));
    let text=key==='source'?cellText(el.querySelector('a'))||val:val;
    if(!meaningful(text)||(/[.…]{1,3}$/.test(text)&&alt.startsWith(text.replace(/[.…]+$/,'')))) text=alt||el.dataset.value||'';
    return meaningful(stripLabel(text));
  }
  function readRow(container,cache) {
    const table=container.closest('table');
    if(table&&!cache.has(table)) cache.set(table,indexHeaders(table));
    const headers=cache.get(table)||{};
    const labelled={};
    for(const c of (container.cells||container.querySelectorAll('[data-label],[data-title],[aria-label],.field,li,p'))){
      const key=columnFor(c.dataset.label||c.dataset.title||c.getAttribute('aria-label')||'')||columnFor(tidy(c.textContent).match(/^([^:：]{1,9})[:：]/)?.[1]);
      if(key) labelled[key]=c;
    }
    const out={};
    for(const [key,[selector]] of Object.entries(columns)){
      // 带复选框或独立固定表头时表头可能与数据错列，优先读本行字段。
      const indexed=container.cells?.[headers[key]];
      const field=container.querySelector(selector);
      const byHeader=indexed&&!indexed.matches('.name,.title,.operate,.operation,.check')?indexed:null;
      const candidates=[labelled[key],field,byHeader];
      out[key]='';
      for(const el of candidates) {
        const v=cellValue(el,key);
        if(v){out[key]=v;break;}
      }
      if(!out[key]){
        const data=container.dataset[key]??container.dataset[({authors:'author',quote:'cited',downloads:'download',date:'pubdate',source:'journal'})[key]];
        if(data!=null) out[key]=['quote','downloads'].includes(key)?String(metric(data)??''):meaningful(data);
      }
    }
    return out;
  }
  function cleanDOI(text) {
    return tidy(text).match(/\b10\.\d{4,9}\/[a-z0-9._;()/:+-]+/i)?.[0]?.replace(/[.,;]+$/,'')||'';
  }
  function typeCode(value) {
    const v=compact(value).toUpperCase();
    if(/学位|博士|硕士|C[MD]FD|CDFD|THESIS|DISSERTATION|^D$/.test(v)) return 'D';
    if(/期刊|学报|CJFD|CAPJ|CJFQ|JOURNAL|^J$/.test(v)) return 'J';
    if(/会议|论文集|CPFD|IPFD|CONFERENCE|^C$/.test(v)) return 'C';
    if(/报纸|报刊|CCND|NEWSPAPER|^N$/.test(v)) return 'N';
    if(/图书|专著|BOOK|^M$/.test(v)) return 'M';
    return '';
  }
  function indicator(row){
    return typeCode(row.kind)||typeCode(row.db)||(row.journalURL||row.issue||row.volume?'J':'');
  }
  function pageRange(value) {
    const text=compact(value).normalize('NFKC').replace(/[–—―~～]/g,'-').replace(/^第/,'').replace(/页$/,'');
    return /^[A-Za-z]?\d{1,6}(?:-[A-Za-z]?\d{1,6})?(?:[+,][A-Za-z]?\d{1,6}(?:-[A-Za-z]?\d{1,6})?)*$/.test(text)?text:'';
  }
  function articleDOI(doc) {
    for(const key of ['citation_doi','dc.identifier.doi','dc.identifier','prism.doi']){
      for(const item of doc.querySelectorAll('meta[name="'+key+'" i]')){
        const value=cleanDOI(item.content);
        if(value)return value;
      }
    }
    for(const item of doc.querySelectorAll('.doi,.DOI,#doi,.wx-tit [data-doi],.doc-top .row,.brief .row,.doc-info .row,.doc-inform .row,.doc-inf .row,.journal-info,.top-tip,a[href*="doi.org/"]')){
      if(item.closest('.references,.reference,.recommend,.ref-list,#reference,#refs,.ref_list,.refList,.ref-list-box,.similar,.related,.abstract,.keywords'))continue;
      const text=cellText(item);
      if(item.matches('.row,.top-tip,.journal-info')&&!/\bdoi\b/i.test(text))continue;
      const doi=cleanDOI(item.getAttribute('data-doi'))||cleanDOI(text)||cleanDOI(item.getAttribute('href'));
      if(doi)return doi;
    }
    return '';
  }
  function enrich(row,doc) {
    const meta=(...keys)=>keys.map(key=>meaningful(doc.querySelector('meta[name="'+key+'" i]')?.content)).find(Boolean)||'';
    const authors=Array.from(doc.querySelectorAll('meta[name="citation_author" i]'),el=>tidy(el.content)).filter(Boolean);
    if(!authors.length)authors.push(...Array.from(doc.querySelectorAll('meta[name="dc.creator" i]'),el=>tidy(el.content)).filter(Boolean));
    const byline=authors.join('、').replace(/[;；]\s*/g,'、')||groupText(doc.querySelector('#authorpart,.wx-tit .authors,.wx-tit .author,.brief .author'));
    if(byline&&(!row.authors||writerList(byline).length>writerList(row.authors).length||/[.…]$/.test(row.authors))) row.authors=byline;
    const journal=meta('citation_journal_title'), school=meta('citation_dissertation_institution'), conference=meta('citation_conference_title');
    const tip=doc.querySelector('.top-tip,.top-tip-title,.journal-info,.wx-tit .source,.doc-top .source');
    const line=cellText(tip).normalize('NFKC').replace(/\s+/g,' ');
    const imprint=line.match(/((?:19|20)\d{2})\s*[,，]?\s*(\d{1,4})?\s*\(\s*(增刊\d*|[a-zA-Z]?\d{1,3})\s*\)\s*(?:[:：]\s*([A-Za-z]?\d+(?:\s*[-—–~]\s*[A-Za-z]?\d+)?(?:\s*\+\s*\d+(?:\s*[-—–~]\s*\d+)?)*))?/);
    const chinese=line.match(/((?:19|20)\d{2})\s*年\s*[,，]?\s*(?:第?\s*(\d{1,4})\s*卷\s*[,，]?\s*)?第?\s*(\d{1,3}|增刊\d*)\s*期(?:\s*[,，:：]?\s*第?\s*([A-Za-z]?\d+(?:\s*[-—–~]\s*[A-Za-z]?\d+)?(?:\s*\+\s*\d+(?:\s*[-—–~]\s*\d+)?)*)\s*页)?/);
    const issueLine=imprint||chinese;
    const journalName=cellText(tip?.querySelector('a'))||(issueLine?line.slice(0,issueLine.index).replace(/[.。,，\s]+$/,''):'');
    const details=journal||school||conference||meta('citation_book_title')||journalName;
    if(!row.source||/[.…]$/.test(row.source))row.source=details;
    if(!typeCode(row.kind)) row.kind=school?'学位论文':journal?'期刊':conference?'会议':meta('citation_book_title')?'图书':meta('dc.type')||(issueLine?'期刊':row.kind);
    const published=meta('citation_publication_date','citation_date','dc.date');
    const date=published||issueLine?.[1]||'';
    if(dateKey(date)&&(!row.date||row.date.length<date.length)) row.date=date;
    row.pubyear=issueLine?.[1]||published.match(/(?:19|20)\d{2}/)?.[0]||row.pubyear||'';
    row.volume=meaningful(row.volume)||meta('citation_volume','prism.volume')||issueLine?.[2]||'';
    row.issue=meaningful(row.issue)||meta('citation_issue','prism.number')||issueLine?.[3]||'';
    const first=meta('citation_firstpage','citation_first_page','prism.startingPage'), last=meta('citation_lastpage','citation_last_page','prism.endingPage');
    // 只从论文自己的出版信息取明确的页码，排除页数、参考文献和相关推荐。
    const ranges=[row.pages,meta('citation_pages','citation_page_range','prism.pageRange'),issueLine?.[4],
      first+(first&&last&&last!==first?'-'+last:'')];
    if(!ranges.some(v=>pageRange(v).includes('-'))){
      for(const el of doc.querySelectorAll('.top-tip,.top-tip-title,.journal-info,.doc-top .source,.wx-tit .source,.doc-top .row,.brief .row,.doc-inf .row,.doc-inform .row,.doc-info .row,.doc-info li,#pageRange')){
        if(el.closest('.references,.reference,.recommend,.ref-list,#reference'))continue;
        const label=cellText(el).normalize('NFKC');
        const pages=label.match(/(?:^|[;,\s])(?:起止)?页\s*码\s*:\s*([A-Za-z]?\d+(?:\s*[-—–~]\s*[A-Za-z]?\d+)?(?:\s*[+,]\s*\d+(?:\s*[-—–~]\s*\d+)?)*)/);
        if(pages)ranges.push(pages[1]);
        else if(el.id==='pageRange')ranges.push(label);
      }
    }
    const valid=ranges.map(pageRange).filter(Boolean);
    const primary=valid[0]||'';
    row.pages=valid.find(v=>v.startsWith(primary+'+')||/^\w+$/.test(primary)&&v.startsWith(primary+'-'))||primary;
    row.doi=cleanDOI(row.doi)||articleDOI(doc);
    row.place ||= meta('citation_publisher_location','citation_place','citation_place_of_publication');
    row.publisher ||= meta('citation_publisher');
    row.keywords ||= groupText(doc.querySelector('.keywords')).replace(/^关\s*键\s*词\s*[:：]?\s*/,'')||meta('citation_keywords','keywords');
    row.detailJournalURL=journalFrom(doc,publicDetail(row),row.source);
    row.journalURL ||= row.detailJournalURL;
    const levels=journalLabels(doc);
    if(levels.length)row.level ||= levels.join(' · ');
    for(const [key,sel,field] of [['quote','.wx-tit .quote,.total-cites,#citedCount,.cited-count','citation_count'],['downloads','.wx-tit .download-count,.total-download,#downloadCount','citation_download_count']]){
      if(row[key]==='') row[key]=cellValue(doc.querySelector(sel),key)||String(metric(meta(field))??'');
    }
    paintRow(row);
    row.checkedDetail=true;
  }
  function paintRow(row) {
    row.byline.textContent=row.authors||row.author||'—';
    row.tags.textContent=row.keywords?'关键词　'+row.keywords:'';
    row.tags.title=row.tags.textContent;
    row.levelNode.replaceChildren();
    drawIndex(row);
    const extra=[row.volume&&row.volume+'卷',row.issue&&row.issue+'期',row.pages&&row.pages+'页'].filter(Boolean).join(' · ');
    if(extra)add('div',row.levelNode,extra,'pages');
    row.typeTag.textContent=({J:'期刊',D:'学位',C:'会议',N:'报纸',M:'图书'})[indicator(row)]||'';
    row.typeTag.hidden=!row.typeTag.textContent;
    row.byline.title=row.byline.textContent;
    for(const key of ['source','date','quote','downloads']){
      const node=row.values[key];
      node.textContent=row[key]||'—';
      node.title=row[key]||'该页面未提供此项';
    }
  }
  function orderedRows(){
    if(!sortKey) return rows.slice();
    const value=r=>sortKey==='date'?dateKey(r.date):sortKey==='source'?r.source||null:metric(r[sortKey]);
    return rows.slice().sort((a,b)=>{
      const x=value(a),y=value(b);
      if(x===null||y===null) return (x===null)-(y===null);
      return (descending?-1:1)*(typeof x==='string'?x.localeCompare(y,'zh-CN'):x-y);
    });
  }
  function arrange(){
    for(const [key,btn] of headButtons){
      btn.textContent=btn.dataset.label+(key!==sortKey?' ↕':descending?' ↓':' ↑');
      btn.classList.toggle('sorted',key===sortKey);
    }
    for(const row of orderedRows()) list.append(row.line,row.reason);
  }
  let citeStyle,copyRefs,peekRefs,exportBtn,exportType,reader,refText,refHint,notice,backBtn,importChecks;
  const writerList=value=>tidy(value).replace(/^作者\s*[:：]\s*/,'').split(/\s*(?:[、;；，]|,(?=\s*[\u3400-\u9fff]))\s*/)
    .map(name=>name.replace(/[\s*＊†‡¹²³⁴⁵⁶⁷⁸⁹⁰]+$/u,'').trim()).filter(s=>s&&!/^(?:更多|展开|收起|等|…+|\.{2,})$/.test(s));
  function bibliographyData(row) {
    const type=indicator(row);
    const authorText=meaningful(row.authors)||meaningful(row.author);
    const authors=writerList(authorText.replace(/(?:[,，、;；]?\s*等|…+|\.{3})$/,''));
    const abbreviated=/(?:等|…+|\.{3})$/.test(authorText);
    const source=meaningful(type==='M' ? row.publisher||row.source : row.source).replace(/^《|》$/g,'');
    const year=row.pubyear||tidy(row.date).match(/(?:19|20)\d{2}/)?.[0]||'';
    const vol=meaningful(row.volume).replace(/^第|卷$/g,'').trim();
    const no=meaningful(row.issue).replace(/^[第(（\s]+|[期）)\s]+$/g,'').replace(/^0+(?=\d)/,'');
    const pages=pageRange(row.pages);
    const misses=[];
    if(!authors.length||abbreviated||/[.…]$/.test(authorText)&&/[\u3400-\u9fff]/.test(authorText)) misses.push('作者');
    if(!type) misses.push('类型');
    if(/[.…]{2,}$|…$/.test(tidy(row.name)))misses.push('完整题名');
    if(!source||/…$|\.{3}$/.test(source)) misses.push('来源');
    if(!year) misses.push('年份');
    if(type==='J'){
      if(!no) misses.push('期号');
      if(!pages) misses.push('页码');
    }
    if((type==='D'||type==='M')&&!row.place) misses.push('出版地');
    if(type==='C'&&!row.publisher) misses.push('出版者');
    if(type==='N'&&(!row.date||row.date.length<8)) misses.push('日期');
    return {type,authors,abbreviated,source,year,vol,no,pages,misses};
  }
  function selectedRows(){return orderedRows().filter(row=>row.box.checked);}
  // 中文纯文本模板。只用面板中的字段，原始题录用于导出，排序和编号均以当前选择为准。
  const refStyles={gb:'GB/T 7714-2025',mla:'MLA',apa:'APA',law:'法学脚注'};
  const sentence=text=>text&&!/[.。!?！？]$/.test(text)?text+'.':text;
  const joinParts=(values,sep=',')=>values.filter(Boolean).join(sep);
  function publicationDate(row,year){
    const date=tidy(row.date).match(/^(\d{4})[年./-](\d{1,2})[月./-](\d{1,2})/);
    return date&&date[1]===year?year+'-'+date[2].padStart(2,'0')+'-'+date[3].padStart(2,'0'):year;
  }
  function citation(row,b,style){
    const {type,authors,abbreviated,source,year,vol,no,pages}=b;
    const name=tidy(row.name),place=meaningful(row.place);
    const date=type==='N'?publicationDate(row,year):year;
    const publisher=joinParts([place,type==='C'?meaningful(row.publisher):source],':');
    const issue=no?'('+no+')':'';
    const book=type==='M'||type==='D',meeting=type==='C';
    const credit=authors.join('、')+(abbreviated&&authors.length?'等':'');
    const degree=tidy(row.kind).match(/博士|硕士/)?.[0]||(/CDFD/i.test(row.db)?'博士':/CMFD/i.test(row.db)?'硕士':'');
    if(style==='law'){
      const origin=source?'《'+source+'》':'';
      const pieces=[(credit?credit+'：':'')+'《'+name+'》'];
      if(type==='D'){
        pieces.push(joinParts([source,year&&year+'年',degree+'学位论文'],''));
      }else if(type==='J'||type==='N'){
        const when=type==='N' ? (date.includes('-')?date.replace(/^(\d{4})-0?(\d+)-0?(\d+)$/,'$1年$2月$3日'):year&&year+'年') :
          (year?year+'年':'')+(no?(/增刊/.test(no)?no:'第'+no+'期'):(vol?'第'+vol+'卷':''));
        pieces.push((origin?'载'+origin:'')+when);
      }else pieces.push(joinParts([source,year&&year+'年'],'，'));
      if(pages)pieces.push('第'+pages.replace(/-/g,'—')+'页');
      return joinParts(pieces,'，')+'。';
    }
    let result;
    if(style==='mla'){
      const author=authors.length>2||abbreviated&&authors.length?authors[0]+',et al.':
        authors.length===2?authors[0]+',and '+authors[1]:credit;
      const title=book?sentence(name):'"'+sentence(name)+'"';
      let imprint;
      if(book)imprint=joinParts([source,year,type==='D'?degree+'学位论文':'']);
      else if(meeting||type==='N')imprint=joinParts([source,meeting&&publisher,date]);
      else{
        const index=joinParts([vol,no],'.');
        imprint=joinParts([source,index],' ')+(year?(index||source?'('+year+')':year):'');
      }
      result=sentence(author)+title+joinParts([imprint,pages],':');
    }else if(style==='apa'){
      const author=abbreviated||authors.length<2?credit:
        authors.length>20?authors.slice(0,19).join(', ')+', …, '+authors.at(-1):
        authors.slice(0,-1).join(', ')+(authors.length>2?',':'')+' &\u00a0'+authors.at(-1);
      const imprint=book?(type==='D'?joinParts([degree+'学位论文',source],'，'):source):
        joinParts([source,meeting?publisher:vol+issue,pages]);
      result=sentence(author)+(date?'('+date+').':'')+sentence(name)+(type==='D'?'('+imprint+')':imprint);
    }else{
      const author=authors.slice(0,3).join(',')+(authors.length>3||abbreviated&&authors.length?',等':'');
      const title=name+(type?'['+type+']':'');
      let imprint;
      if(book)imprint=joinParts([publisher,year]);
      else if(meeting)imprint=joinParts([source,publisher,year]);
      else if(type==='N')imprint=joinParts([source,date])+issue;
      else imprint=joinParts([source,year,vol])+issue;
      imprint=joinParts([imprint,pages],':');
      result=sentence(author)+title+(imprint?(meeting?'//':'.')+imprint:'');
    }
    const doi=cleanDOI(row.doi);
    const prefix=style==='gb'?'DOI:':style==='mla'?'doi:':'https://doi.org/';
    return sentence(result)+(doi?prefix+doi+'.':'');
  }
  function makeRefs(){
    const items=selectedRows(),style=citeStyle.value,numbered=numberRefs.checked,missing=[];
    const text=items.map((row,i)=>{
      const b=bibliographyData(row);
      if(b.misses.length)missing.push({n:i+1,name:row.name,fields:b.misses});
      return (numbered?'['+(i+1)+']':'')+citation(row,b,style);
    }).join('\n');
    return {text,count:items.length,style,numbered,missing,key:style+'-'+Number(numbered)};
  }
  function csvValue(v){
    let value=tidy(v);
    if(/^[=+\-@＝＋－＠]/.test(value))value="'"+value;
    return '"'+value.replace(/"/g,'""')+'"';
  }
  function csvContent(items){
    const header=['序号','题名','作者','文献类型','文献来源','发表时间','卷','期','页码','被引','下载次数','关键词','期刊标签','DOI','待核对字段'];
    const body=items.map((r,i)=>{
      const b=bibliographyData(r);
      return [i+1,r.name,r.authors||r.author,r.kind||b.type,r.source,r.date,b.vol,b.no,b.pages,r.quote,r.downloads,r.keywords,tagList(r).join(' · '),r.doi,b.misses.join('、')];
    });
    return '\uFEFF'+[header,...body].map(row=>row.map(csvValue).join(',')).join('\r\n')+'\r\n';
  }
  function risContent(items){
    return items.map(row=>{
      const {type,authors,year,vol,no,pages}=bibliographyData(row);
      const lines=[];
      const push=(key,value)=>{ if(tidy(value)) lines.push(key+'  - '+tidy(value)); };
      push('TY',({J:'JOUR',D:'THES',C:'CONF',N:'NEWS',M:'BOOK'})[type]||'GEN');
      push('TI',row.name);
      authors.forEach(v=>push('AU',v));
      if(type==='D'||type==='M')push('PB',type==='M'?row.publisher||row.source:row.source);
      else{push(type==='J'?'JO':'T2',row.source);push('PB',row.publisher);}
      push('CY',row.place);push('PY',year);
      const d=tidy(row.date).match(/^(\d{4})[-./年](\d{1,2})[-./月](\d{1,2})日?/);
      if(d&&year===d[1])push('DA',d[1]+'/'+d[2].padStart(2,'0')+'/'+d[3].padStart(2,'0'));
      push('VL',vol);push('IS',no);
      const range=pages.match(/^(\w+)-(\w+)$/);
      push('SP',range?.[1]||pages);push('EP',range?.[2]);
      push('DO',row.doi);
      (row.keywords||'').split(/[、;；]/).forEach(word=>push('KW',word));
      lines.push('ER  - ');
      return lines.join('\r\n');
    }).join('\r\n\r\n')+'\r\n';
  }
  function endnoteContent(items){
    return items.map(row=>{
      const {type,authors,source,year,vol,no,pages}=bibliographyData(row);
      const lines=[];
      const push=(tag,value)=>{if(tidy(value))lines.push('%'+tag+' '+tidy(value));};
      push('0',({J:'Journal Article',D:'Thesis',M:'Book',C:'Conference Paper',N:'Newspaper Article'})[type]||'Generic');
      authors.forEach(a=>push('A',a));
      push('T',row.name);
      if(type==='J'||type==='N')push('J',source);
      else if(type!=='M'&&type!=='D')push('B',source);
      push('I',type==='D'||type==='M'?source:row.publisher);
      push('C',row.place);push('D',year);
      push('V',vol);push('N',no);push('P',pages);push('R',cleanDOI(row.doi));
      tidy(row.keywords).split(/[、;；]/).forEach(w=>push('K',w));
      return lines.join('\r\n');
    }).join('\r\n\r\n')+'\r\n';
  }
  function bibContent(items){
    // 避免将网页中的 TeX 命令和字段分隔符写成可执行标记。
    const escape=value=>tidy(value).replace(/[\\{}%$#_&~^]/g,c=>
      ({'\\':'\\textbackslash{}','~':'\\textasciitilde{}','^':'\\textasciicircum{}'})[c]||'\\'+c);
    return items.map((row,i)=>{
      const {type,authors,source,year,vol,no,pages}=bibliographyData(row);
      const entry=({J:'article',M:'book',D:/博士/.test(row.kind)||/CDFD/i.test(row.db)?'phdthesis':/硕士/.test(row.kind)||/CMFD/i.test(row.db)?'mastersthesis':'misc',C:'inproceedings'})[type]||'misc';
      const lines=[];
      const push=(field,val)=>{if(tidy(val))lines.push('  '+field+' = {'+escape(val)+'}');};
      push('title',row.name);push('author',authors.join(' and '));
      push(({J:'journal',M:'publisher',C:'booktitle',D:entry==='misc'?'howpublished':'school'})[type]||'howpublished',source);
      if(type==='C')push('publisher',row.publisher);
      push('address',row.place);push('year',year);push('volume',vol);push('number',no);
      push('pages',pages.replace(/-/g,'--'));push('doi',cleanDOI(row.doi));push('keywords',row.keywords);
      return '@'+entry+'{ref'+(year||'')+'_'+(i+1)+',\n'+lines.join(',\n')+'\n}';
    }).join('\n\n')+'\n';
  }
  const outputFormats={
    ris:['RIS','application/x-research-info-systems',risContent,'适用于 Zotero、EndNote 等文献管理工具'],
    csv:['CSV','text/csv',csvContent,'用 Excel 等表格软件打开'],
    bib:['BibTeX','application/x-bibtex',bibContent,'用于 LaTeX 文献库'],
    enw:['EndNote (.enw)','text/plain',endnoteContent,'EndNote 标记格式'],
    txt:['引文 TXT','text/plain',()=>makeRefs().text,'按当前引用格式和编号保存文本']
  };
  async function exportSelected(e){
    if(!e.isTrusted||busy||!reader.hidden||exportBtn.disabled)return;
    const items=selectedRows(),fmt=exportType.value;
    if(!items.length||!Object.hasOwn(outputFormats,fmt))return;
    const [label,mime,generate]=outputFormats[fmt];
    try{
      const data=new Blob([generate(items)],{type:mime+';charset=utf-8'});
      await saveFile(data,(fmt==='txt'?'参考文献':'题录')+'-'+items.length+'篇.'+fmt);
      announce('已提交 '+items.length+' 篇的 '+label+' 文件，请查看浏览器下载记录。');
    }catch{announce('文件未能保存，请检查浏览器的下载权限。');}
  }
  let numberRefs,saveText,refCapture;
  const refDrafts=new Map();
  const numbering={gb:true,mla:true,apa:true,law:false};
  function announce(text){
    notice.textContent=text;
    notice.hidden=!text;
  }
  function renderPreview(data,manual=false) {
    refCapture=data;
    reader.querySelector('b').textContent=refStyles[data.style]+' · 引文预览（'+data.count+' 篇）';
    reader.hidden=false;list.hidden=true;
    refText.value=refDrafts.get(data.key)??data.text;
    refHint.textContent=manual?'浏览器限制自动复制。已选中文本，按 Ctrl+C 复制。':
      '可直接编辑。切换格式会保留当前修改，返回列表前请先复制或保存。';
    if(data.missing.length){
      const detail=add('details',refHint);
      add('summary',detail,data.missing.length+' 篇题录有缺项，已按现有信息生成。展开核对');
      const issues=add('div',detail,'','issues');
      for(const item of data.missing)add('div',issues,'第 '+item.n+' 篇《'+item.name+'》缺少或需核对的字段为'+item.fields.join('、'));
    }
    if(manual){refText.focus();refText.select();}
  }
  function preview(data,manual=false){
    renderPreview(data,manual);
    refreshBatch();
  }
  function previewSelected(){
    if(busy||!reader.hidden)return;
    const data=makeRefs();
    if(!data.count)return;
    refDrafts.clear();announce('');preview(data);
  }
  function backToList(){
    if(!reader)return;
    reader.hidden=true;list.hidden=false;
    refDrafts.clear();refText.value='';refCapture=null;refreshBatch();queueJournals();
  }
  async function copySelected(e){
    if(!e.isTrusted||busy||copyRefs.disabled)return;
    const editing=!reader.hidden;
    const data=editing?refCapture:makeRefs();
    const text=editing?refText.value:data.text;
    if(!text.trim())return;
    try{
      await navigator.clipboard.writeText(text);
      const changed=editing&&data.text!==text;
      announce(changed?'已复制编辑后的参考文献。':'已复制 '+data.count+' 篇 '+refStyles[data.style]+' 引文。'+
        (data.missing.length?'其中 '+data.missing.length+' 篇题录有缺项，可在预览中核对。':''));
    }catch{
      if(editing){refText.focus();refText.select();}else preview(data,true);
      announce('请按 Ctrl+C 复制选中的引用。');
    }
  }
  function buildTools(parent){
    const tools=add('div',parent,'','tools');
    const cite=add('div',tools,'','cite');
    citeStyle=add('select',cite);
    citeStyle.setAttribute('aria-label','引用格式');
    for(const [key,name] of Object.entries(refStyles))add('option',citeStyle,name).value=key;
    citeStyle.title='根据现有题录生成引文，按面板顺序排列';
    const label=add('label',cite,'','number');
    numberRefs=add('input',label);numberRefs.type='checkbox';numberRefs.checked=numbering.gb;
    add('span',label,'编号');
    copyRefs=add('button',cite,'复制参考文献','copyRefs');
    copyRefs.onclick=copySelected;
    peekRefs=add('button',cite,'预览与编辑','peek');
    peekRefs.onclick=e=>{if(e.isTrusted)previewSelected();};
    const outputs=add('div',tools,'','outputs');
    exportType=add('select',outputs);
    exportType.setAttribute('aria-label','导出格式');
    for(const [key,[name,,,help]] of Object.entries(outputFormats)){
      const option=add('option',exportType,name);
      option.value=key;option.title=help;
    }
    exportType.onchange=()=>{exportType.title=outputFormats[exportType.value][3];announce('');};
    exportType.title=outputFormats.ris[3];
    exportBtn=add('button',outputs,'导出题录');
    exportBtn.onclick=exportSelected;
    notice=add('p',parent,'','notice');notice.hidden=true;
    notice.setAttribute('role','status');
  }
  function buildReader(parent){
    reader=add('div',parent,'','reader');reader.hidden=true;
    const top=add('div',reader,'','readerTop');
    add('b',top,'引文预览');
    saveText=add('button',top,'保存 TXT');
    saveText.onclick=async e=>{
      if(!e.isTrusted||busy||reader.hidden||refText.readOnly||!refText.value.trim())return;
      try{
        await saveFile(new Blob([refText.value],{type:'text/plain;charset=utf-8'}),'参考文献-'+refStyles[refCapture.style].replace('/','-')+'.txt');
        announce('已提交预览文本，请查看浏览器下载记录。');
      }catch{announce('文件未能保存，请复制预览内容。');}
    };
    backBtn=add('button',top,'返回列表');backBtn.onclick=()=>{backToList();announce('');};
    refHint=add('div',reader,'','hint');
    refText=add('textarea',reader);
    refText.setAttribute('aria-label','参考文献');
    refText.spellcheck=false;
    refText.oninput=()=>{
      if(refCapture)refDrafts.set(refCapture.key,refText.value);
      copyRefs.disabled=saveText.disabled=busy||!refText.value.trim();
      announce('');
    };
    reader.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Escape'){backToList();announce('');}});
    function refreshStyle(){
      announce('');
      if(!reader.hidden)preview(makeRefs());
    }
    citeStyle.onchange=()=>{numberRefs.checked=numbering[citeStyle.value];refreshStyle();};
    numberRefs.onchange=()=>{numbering[citeStyle.value]=numberRefs.checked;refreshStyle();};
  }
  // 仅供公开题录补全和刊页标签查询。引文生成和导出不经过此模块。
  const journals=new Map(),detailCache=new Map();
  const PUBLIC_KNS='https://kns.cnki.net',PUBLIC_NAVI='https://navi.cnki.net';
  let infoTask=false;
  let indexButton,checkingJournals=false,indexHalted=false,journalWake=false,resumeIndex=false;
  const safeTitle=s=>String(s||'').normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,'');
  function publicDetail(row){
    const u=parse(row.detailURL);
    if(!u||u.username||u.password)return '';
    const proxy=parts(u.href),path=proxy?.path||u.pathname;
    if(!proxy&&!/^(kns8?|www)\.cnki\.net$/i.test(u.hostname))return '';
    if(!/^\/kcms2?\/(?:article|detail|abstract|document|doc)(?:[/.]|$)/i.test(path)||/\/(download|order|pay|login|logout|redirect)(?:[/.;]|$)|%2f|%5c/i.test(path))return '';
    const clean=new URL(PUBLIC_KNS+path);
    // 只传知网论文定位字段，丢弃校方代理前缀、重定向参数和页面片段。
    const fields=u.search.slice(1).split('&').filter(pair=>/^(?:v|dbcode|dbname|filename|uniplatform|language|doi|id|tablename|resource|platform)=/i.test(pair));
    clean.search=fields.join('&');
    return clean.href;
  }
  function journalAddress(raw,base) {
    raw=String(raw||'').trim();
    const u=parse(raw,/^\/knavi\//i.test(raw)?PUBLIC_NAVI:base);
    if(!raw||!u||u.username||u.password||u.protocol!=='https:')return '';
    const proxy=parts(u.href);
    if(!proxy&&u.origin!==PUBLIC_NAVI&&u.origin!==PUBLIC_KNS)return '';
    const path=proxy?.path||u.pathname;
    if(!/^\/knavi\/(?:journals?\/|journalDetail\b|detail(?:[/.]|$)|periodical\/|pub\/)/i.test(path)||/%2f|%5c|\/(?:redirect|logout|login|download|pay)(?:[/.;]|$)/i.test(path))return '';
    if([...u.searchParams.keys()].some(k=>/^(?:redirect|next|returnurl|callback|target|url)$/i.test(k)))return '';
    const allowed=/^(?:p|pykm|uniplatform|language|code|journalcode|baseid|id|dbname|dbcode|filename|pcode|year|issue)$/i;
    // p 是知网给的定位串，不能用表单规则把加号转成空格，或重新编码末尾的等号。
    const fields=u.search.slice(1).split('&').filter(pair=>allowed.test(pair.split('=',1)[0])&&/^[^=]+=.+$/.test(pair));
    if(fields.filter(pair=>/^p=/i.test(pair)).length>1)return '';
    if(/^\/knavi\/(?:journalDetail|detail)(?:\.\w+)?\/?$/i.test(path)&&
      !fields.some(pair=>/^(?:p|pykm|code|journalcode|baseid|id|filename|pcode)=.+/i.test(pair)&&new URLSearchParams(pair).values().next().value.trim()))return '';
    return PUBLIC_NAVI+path+(fields.length?'?'+fields.join('&'):'');
  }
  function journalFrom(container,base,source){
    const links=container.querySelectorAll('.source a[href],.journal a[href],.source-name a[href],.top-tip a[href],a[href*="/knavi/"]');
    for(const a of links){
      const href=journalAddress(a.getAttribute('href'),base);
      if(href && (a.closest('.source,.journal,.top-tip,.source-name')||source&&(safeTitle(a.textContent)===safeTitle(source)||safeTitle(a.title)===safeTitle(source))))return href;
    }
    return '';
  }
  function journalLabels(doc) {
    const tags=new Set();
    for(const el of doc.querySelectorAll('.journalType2 span,.journalType span,.journal-level span,.journal-type span,.source-level span,.journalType img[title],.journalType img[alt]')){
      const tag=tidy(cellText(el)||el.title||el.getAttribute('alt'));
      if(tag && tag.length<100 && !/^(?:更多|展开|收起|查看|暂无|无|[-—])$/.test(tag))tags.add(tag);
    }
    return [...tags];
  }
  function tagList(row){
    const raw=row.journalTags?.length?row.journalTags:String(row.level||'').split(/ · |[;；/]/);
    return [...new Set(raw.map(meaningful).filter(Boolean))];
  }
  function drawIndex(row){
    const tags=tagList(row);
    const area=add('div',row.levelNode,'','indexes');
    for(const tag of tags){
      const cls=/扩展|扩[版刊]|扩张|增刊|extension/i.test(tag)?'ext':/CSSCI|中文社会科学引文索引/i.test(tag)?'cssci':/北大核心|中文核心|核心期刊/.test(tag)?'core':'other';
      const chip=add('b',area,tag,'index '+cls);
      chip.title=(row.journalTags?.length?'期刊主页':'论文或检索页')+'标注「'+tag+'」。请按论文发表年度另核目录。';
    }
    if(!tags.length && (row.journalURL||indicator(row)==='J')){
      const chip=add('span',area,row.journalStatus||(row.journalURL?'待查':'未取得刊页'),'index neutral');
      chip.title='未获取标签不代表该期刊不是核心期刊。勾选论文后会自动查找来源链接。';
    }
    if(row.journalURL){
      const a=add('a',area,'刊页 ↗','journalPage');
      a.href=row.journalURL;a.target='_blank';a.rel='noopener noreferrer';
      a.title='查看知网期刊主页';
      a.onclick=e=>{e.stopPropagation();if(e.isTrusted)expectJournal(journalKey(row)).catch(()=>journalMessage('此浏览器无法同步刊页标签，返回后可点「重查期刊标签」。'));};
    }
  }
  // 独立题录模块：直接读当前页面和公开知网接口，不使用学校认证。
  function accessCheck(text,status){
    if([401,403,429,440].includes(status)||/<title[^>]*>[^<]{0,50}(?:登录|验证|访问受限)|请完成安全验证|访问过于频繁|请输入验证码|下载篇数超出限额|账号异常/.test(text))
      fail('知网要求登录、验证或限制了访问，已暂停。请在原站处理。','blocked');
    if(status<200||status>=300)fail('知网未返回可用数据（HTTP '+status+'）。',[404,405].includes(status)?'missing':undefined);
  }
  // 首页、学校登录、下载请求均不在本模块。跨域只允许公开题录和期刊页。
  let activeCount=0;
  const backlog=[];
  async function limited(fn){
    if(activeCount>=5)await new Promise(resolve=>backlog.push(resolve));
    else activeCount++;
    try{return await fn();}finally{
      if(backlog.length)backlog.shift()();else activeCount--;
    }
  }
  function direct(url,allowed){
    const link=parse(url);
    if(!link||link.username||link.password||![PUBLIC_KNS,PUBLIC_NAVI].includes(link.origin))fail('题录地址不属于知网。');
    const valid=link.origin===PUBLIC_NAVI ? journalAddress(url,url)===url : publicDetail({detailURL:url})===url;
    if(!valid)fail('未识别到知网题录地址。');
    return limited(async()=>{
      if(allowed&&!allowed())fail('已停止读取。','cancelled');
      if(link.origin!==location.origin)return publicMetadata(url);
    const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),15000);
    try{
      const r=await fetch(link.href,{mode:'same-origin',credentials:'same-origin',referrerPolicy:'no-referrer',redirect:'error',signal:controller.signal});
      const text=await r.text();
      accessCheck(text,r.status);
      return text;
    }finally{clearTimeout(timer);}
    });
  }
  function publicMetadata(url) {
    return new Promise((resolve,reject)=>{
      const journal=parse(url).origin===PUBLIC_NAVI;
      const stop=()=>reject(new Error('metadata'));
      // 只允许 navi.cnki.net 原站使用浏览器管理的知网刊页会话，手动处理跳转。
      // 跨域论文题录仍匿名。绝不取出、复制或拼接学校凭据。
      GM_xmlhttpRequest({method:'GET',url,anonymous:!journal,redirect:journal?'manual':'error',timeout:15000,responseType:'text',
        onload:r=>{
          try{
            if(journal && (r.status===0||r.status>=300&&r.status<400||r.finalUrl&&r.finalUrl!==url))fail('刊页跳转或需要验证，请打开刊页核对。','blocked');
            if(r.finalUrl && r.finalUrl!==url)return stop();
            accessCheck(r.responseText||'',r.status);resolve(r.responseText);
          }catch(err){reject(err);}
        },onerror:stop,ontimeout:stop,onabort:stop
      });
    });
  }
  function readDetail(row,allowed){
    const url=publicDetail(row);
    if(!url)fail('没有可识别的公开详情链接。');
    if(!detailCache.has(url)){
      const pending=direct(url,allowed).then(html=>{
        const doc=parseHTML(html);
        if(!matchesArticle(doc,row.name))fail('公开详情的题名无法核对。');
        return doc;
      }).catch(err=>{if(detailCache.get(url)===pending)detailCache.delete(url);throw err;});
      if(detailCache.size>=100)detailCache.delete(detailCache.keys().next().value);
      detailCache.set(url,pending);
    }
    return detailCache.get(url).then(doc=>{
      if(!matchesArticle(doc,row.name))fail('题名不一致。');
      return doc;
    });
  }
  async function parallelMap(items,worker,limit=5,halt=()=>false){
    const results=new Array(items.length);
    let cursor=0,fatal;
    async function consume(){
      while(!fatal&&!halt()&&cursor<items.length){
        const i=cursor++;
        try{results[i]=await worker(items[i],i);}
        catch(err){if(!fatal)fatal=Object.assign(err,{recordNumber:i+1});}
      }
    }
    await Promise.all(Array.from({length:Math.min(limit,items.length)},consume));
    if(fatal)throw fatal;
    return results;
  }
  function journalKey(row) {
    const u=parse(row.journalURL);
    if(!u)return '';
    const token=u.pathname.match(/\/knavi\/journals?\/([a-z0-9_-]+)\/(?:detail|index)(?:\/|$)/i);
    const p=u.search.match(/[?&]p=([^&]+)/i);
    if(p)return u.origin+'|p|'+p[1].replace(/%[\da-f]{2}/ig,v=>String.fromCharCode(parseInt(v.slice(1),16)));
    return token?u.origin+'|'+token[1].toUpperCase():u.href;
  }
  // 仅交换本次点击的刊页标识摘要、时间和公开标签，不传链接、凭据或正文。
  const journalSignal='gsupl.journal326';
  let journalNotice;
  const waitingJournals=new Map();
  async function journalDigest(key){
    const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(key));
    return Array.from(new Uint8Array(bytes),v=>v.toString(16).padStart(2,'0')).join('');
  }
  async function expectJournal(key){
    const time=Date.now(),id=await journalDigest(key);
    waitingJournals.set(id,{key,time});
    const slot=journalSignal+'.'+id;
    GM_setValue(slot,time);
    setTimeout(()=>{
      const value=GM_getValue(slot,0);
      if(value===time||value?.time===time)GM_deleteValue(slot);
      if(waitingJournals.get(id)?.time===time)waitingJournals.delete(id);
    },600000);
  }
  async function publishJournal(){
    const url=journalAddress(location.href,location.href);
    if(!url)return;
    const id=await journalDigest(journalKey({journalURL:url})),slot=journalSignal+'.'+id;
    let time=GM_getValue(slot,0);
    if(!time){await new Promise(resolve=>setTimeout(resolve,250));time=GM_getValue(slot,0);}
    if(!Number.isSafeInteger(time)||!time||Date.now()-time>600000)return;
    let timer;
    const observer=new MutationObserver(()=>{clearTimeout(timer);timer=setTimeout(send,200);});
    function send(){
      if(GM_getValue(slot,0)!==time||Date.now()-time>600000||journalAddress(location.href,location.href)!==url)return;
      if(/安全验证|登录|验证码|访问受限/.test(document.title)||document.querySelector('input[type=password]'))return;
      const tags=journalLabels(document).slice(0,24);
      if(!tags.length&&!/^(?:无|暂无|未标注)$/.test(cellText(document.querySelector('.journalType2'))))return;
      observer.disconnect();
      GM_setValue(slot,{id,time,tags});
      GM_setValue(journalSignal,id);
      setTimeout(()=>{if(GM_getValue(slot,null)?.time===time)GM_deleteValue(slot);},600000);
    }
    observer.observe(document.body,{childList:true,subtree:true,characterData:true});
    setTimeout(()=>observer.disconnect(),600000);timer=setTimeout(send,200);
  }
  function journalMessage(text){journalNotice.hidden=!text;journalNotice.textContent=text;}
  function watchJournalResults(){
    function receive(id){
      const request=waitingJournals.get(id);
      if(!request)return;
      const slot=journalSignal+'.'+id,result=GM_getValue(slot,null);
      if(result?.id!==id||request.time!==result.time||Date.now()-request.time>600000||!Array.isArray(result.tags))return;
      const tags=result.tags.filter(v=>typeof v==='string'&&v.length>0&&v.length<100).slice(0,24);
      if(!tags.length&&result.tags.length)return;
      waitingJournals.delete(id);
      GM_deleteValue(slot);
      if(GM_getValue(journalSignal,null)===id)GM_deleteValue(journalSignal);
      journals.set(request.key,tags);
      let matched=false;
      for(const row of rows)if(journalKey(row)===request.key){
        matched=true;row.journalTags=tags;row.journalStatus=tags.length?'':'刊页未标注';paintRow(row);
      }
      if(!matched)return;
      journalMessage('');
      if(indexHalted||checkingJournals){
        resumeIndex=true;
        resume();
      }
    }
    if(typeof GM_addValueChangeListener==='function')GM_addValueChangeListener(journalSignal,(_key,_old,data)=>receive(data));
    function resume(){
      if(document.hidden)return;
      for(const id of waitingJournals.keys())receive(id);
      if(resumeIndex)queueJournals();
    }
    window.addEventListener('focus',resume);document.addEventListener('visibilitychange',resume);
    window.addEventListener('pageshow',resume);
  }
  function journalControls(inReader){
    if(indexButton){
      indexButton.disabled=busy||checkingJournals||inReader;
      if(!checkingJournals)indexButton.textContent='重查期刊标签';
      if(resumeIndex&&!document.hidden&&!checkingJournals&&!busy&&!inReader&&!panel.hidden)queueMicrotask(()=>{if(resumeIndex)queueJournals();});
    }
  }
  async function queueJournals(recheck=false){
    if(!manager||panel.hidden||busy||!reader.hidden)return;
    if(checkingJournals){journalWake=true;return;}
    const manual=recheck;
    if(resumeIndex&&!document.hidden){resumeIndex=false;recheck=true;}
    if(recheck){indexHalted=false;journalMessage('');}
    if(indexHalted)return;
    const initial=location.href,jobs=new Map();
    for(const row of rows){
      const key=journalKey(row);
      if(!key||['D','N','M','C'].includes(indicator(row)))continue;
      if(manual&&tagList(row).length)continue;
      if(manual&&journals.get(key)?.length===0)journals.delete(key);
      if(journals.has(key)){
        row.journalTags=journals.get(key);row.journalStatus=row.journalTags.length?'':'刊页未标注';paintRow(row);
      }else if(!jobs.has(key)&&(recheck||!row.journalStatus))jobs.set(key,row.journalURL);
    }
    if(!jobs.size){if(manual)journalMessage(rows.some(r=>r.journalURL)?'有链接的期刊均已取得标签。勾选论文后会自动查找缺失的刊页。':'未取得有效的刊页链接。勾选期刊论文后会自动查找刊页。');return;}
    checkingJournals=true;journalControls(false);
    let done=0;
    try{
      await parallelMap([...jobs],async ([key,url])=>{
        let tags=null,problem='刊页无法识别',error;
        try{
          const doc=parseHTML(await direct(url));
          const labels=journalLabels(doc);
          if(labels.length||doc.querySelector('.journalType,.journal-title,.journalName,.journal-info,.journal-intro,.journalDetail')){
            tags=labels;if(!journals.has(key))journals.set(key,tags);
          }
        }catch(e){error=e;problem=e.action==='blocked'?'请打开刊页核验':'刊页读取失败';}
        for(const row of rows)if(journalKey(row)===key){
          row.journalTags=journals.get(key)||tags;row.journalStatus=row.journalTags?(row.journalTags.length?'':'刊页未标注'):problem;paintRow(row);
        }
        indexButton.textContent='查刊 '+(++done)+'/'+jobs.size;
        if(error?.action==='blocked'&&!journals.has(key))throw error;
      },5,()=>panel.hidden||initial!==location.href);
      if(manual&&initial===location.href&&!panel.hidden){
        const found=[...jobs.keys()].filter(key=>journals.get(key)?.length).length;
        journalMessage('已重查 '+done+' 种期刊，其中 '+found+' 种取得标签。'+(found<done?'其余请点「刊页 ↗」核对。':''));
      }
    }catch(e){indexHalted=true;journalMessage('查刊暂停。请点「刊页 ↗」查看知网提示，完成验证后可自动带回该刊标签。学校登录状态不受影响。');}
    finally{
      checkingJournals=false;journalControls(!reader.hidden);
      if(journalWake){journalWake=false;queueJournals();}
    }
  }
  // 公开题录和全文分开记进度。只读取当前选中的条目，下载、核验及暂停提示由原流程管理。
  let detailBar,detailSummary,detailProblems,problemTitle,problemList;
  let detailTimer,detailActive=0,detailBlocked=false,needArrange=false,needJournals=false;
  const unfinished=row=>!row.checkedDetail&&!row.detailFailure;
  function selectionChanged(){
    clearTimeout(detailTimer);
    detailTimer=setTimeout(()=>{detailTimer=null;pumpDetails();},140);
    announce('');
    refreshBatch();
  }
  function buildDetailBar(parent){
    detailBar=add('div',parent,'','detailBar');
    detailSummary=add('span',detailBar,'','detailSummary');
    detailSummary.setAttribute('role','status');
    detailProblems=add('details',detailBar);
    problemTitle=add('summary',detailProblems);
    problemList=add('div',detailProblems,'','issues');
    infoButton=add('button',parent,'','detailAction');
    infoButton.onclick=e=>{
      if(!e.isTrusted||busy)return;
      const items=selectedRows();
      if(items.some(unfinished)){
        for(const row of items.filter(unfinished)){
          row.detailJob=null;
          row.detailFailure='已选择使用现有信息。';
          row.skippedDetail=true;
        }
      }else{
        detailBlocked=false;
        for(const row of items)if(row.detailFailure){
          row.detailFailure='';row.skippedDetail=false;
        }
      }
      announce('');refreshBatch();
    };
  }
  function refreshDetails(inReader){
    const items=selectedRows(),total=items.length;
    let matches=0,tried=0,missing=0,waiting=0;
    const issues=[];
    for(const row of rows){
      const label=row.detailState;
      const state=row.checkedDetail?'已核对':row.detailFailure?'未核对':!row.box.checked?'':row.detailJob?'补全中':'待补全';
      if(label.textContent!==state)label.textContent=state;
      label.title=row.detailFailure||'';
      label.classList.toggle('warn',!!row.detailFailure);
    }
    for(const [i,row] of items.entries()){
      if(unfinished(row)){waiting++;continue;}
      if(row.checkedDetail)matches++;
      if(!row.skippedDetail)tried++;
      const fields=bibliographyData(row).misses;
      if(fields.length)missing++;
      if(row.detailFailure||fields.length){
        const text=(row.detailFailure||'')+(fields.length?'待核对'+fields.join('、')+'。':'');
        issues.push('第 '+(i+1)+' 篇《'+row.name+'》 '+text);
      }
    }
    const unverified=total-waiting-matches;
    const pending=waiting>0;
    let message=total?(pending?'自动补全中 '+tried+' / '+total+' 篇':
      tried===total?'已处理 '+total+' / '+total+' 篇':'补全结束 · 已尝试 '+tried+' 篇 · 跳过 '+(total-tried)+' 篇'):'勾选后自动补全卷期、页码和 DOI';
    if(total&&!pending){
      message+='　详情已核对 '+matches+' 篇';
      if(unverified)message+=' · 未核对 '+unverified+' 篇';
      if(missing)message+=' · '+missing+' 篇有缺项';
      if(detailBlocked&&unverified)message+='　公开详情访问受限，请在原站处理后重试。';
    }
    detailBar.hidden=busy||!rows.length;
    if(detailSummary.textContent!==message)detailSummary.textContent=message;
    detailProblems.hidden=pending||!issues.length;
    if(!detailProblems.hidden){
      problemTitle.textContent='查看明细';
      problemList.replaceChildren();
      for(const text of issues)add('div',problemList,text);
    }else detailProblems.open=false;
    infoButton.hidden=busy||(!pending&&(!unverified||inReader));
    infoButton.textContent=pending?'使用现有信息':'重试未核对';
    infoButton.title=pending?'停止本次剩余补全，用已取得的字段生成引文和题录':'仅重新读取所选未核对的公开详情';
    if(inReader&&refText.readOnly&&!pending)renderPreview(makeRefs());
    refText.readOnly=inReader&&pending;
    if(inReader&&pending)refHint.textContent='正在补全所选题录，完成后自动更新并可编辑。也可点「使用现有信息」立即编辑。';
    copyRefs.disabled=busy||!total||pending||(inReader&&!refText.value.trim());
    exportBtn.disabled=busy||!total||pending||inReader;
    saveText.disabled=busy||pending||!refText.value.trim();
    if(pending&&!busy&&!panel.hidden&&!detailTimer&&detailActive<5)queueMicrotask(pumpDetails);
  }
  function pumpDetails(){
    if(!manager||busy||panel.hidden||detailTimer)return;
    let changed=false;
    for(const row of rows){
      if(!row.box.checked||!unfinished(row)||row.detailJob)continue;
      if(detailBlocked){
        row.detailFailure='公开详情访问暂停，尚未读取。';row.skippedDetail=true;
      }else{
        if(detailActive>=5)break;
        const job=row.detailJob={};
        detailActive++;
        queueMicrotask(()=>readSelected(row,job));
      }
      changed=true;
    }
    if(changed)refreshBatch();
    if(!detailActive){
      if(needArrange&&sortKey)arrange();
      needArrange=false;
      if(needJournals){needJournals=false;queueJournals();}
    }
  }
  async function readSelected(row,job){
    const currentJob=()=>row.detailJob===job&&rows.includes(row)&&row.box.checked;
    try{
      const doc=await readDetail(row,()=>currentJob()&&!detailBlocked&&!panel.hidden);
      if(!currentJob())return;
      const existing=row.journalURL;
      enrich(row,doc);
      if(!existing&&row.journalURL)needJournals=true;
      needArrange=true;
    }catch(error){
      if(!currentJob()||error?.action==='cancelled')return;
      if(error?.action==='blocked')detailBlocked=true;
      row.detailFailure=error?.userMessage?error.message:'未能读取公开详情，请检查网络或原站提示。';
    }finally{
      if(row.detailJob===job)row.detailJob=null;
      detailActive--;
      pumpDetails();
      refreshBatch();
    }
  }
  function visibleRows() {
    const items=new Map();
    const cache=new Map();
    const links=document.querySelectorAll('tr td.name a.fz14,tr a.fz14,.result-table-list td.name a,.result-table-list a.fz14,.result-list a.fz14,.list-item a.fz14,.list-item .title a[href],.result-item .title a[href],.result-item a.fz14,tr td.name a[href*="/kcms"],tr td.title a[href*="/kcms"],.result-table-list tr td a[href*="/kcms2/article/"],.list-item a[href*="/kcms2/article/"],.result-item a[href*="/kcms2/article/"]');
    for(const a of links){
      if(!a.getClientRects().length || a.closest('[hidden],[aria-hidden=true]') || getComputedStyle(a).visibility==='hidden') continue;
      const rawHref=a.getAttribute('href');
      const baseOnPage=SCHOOL_PAGE?parts(location.href)?.base:'';
      const u=parse(baseOnPage&&/^\/kcms2?\//i.test(rawHref)?baseOnPage+rawHref:rawHref,location.href);
      if(!u || !/^https?:$/.test(u.protocol)) continue;
      const proxy=parts(u.href);
      const path=proxy?.path||u.pathname;
      if(!/^\/kcms2?\//i.test(path) || (!proxy && !/^(?:kns8?|www)\.cnki\.net$/i.test(u.hostname))) continue;
      const address=(proxy?.base||baseForKns())+path+u.search;
      let name=plainTitle(a,a.title);
      const full=plainTitle(null,a.title);
      const stem=name.replace(/(?:…+|\.{3})$/,'').trim();
      if(stem && stem!==name && compact(full).startsWith(compact(stem))) name=full;
      const container=a.closest('tr,.list-item,.result-item')||a;
      if(!a.matches('.fz14')&&!a.closest('.name,.title,h2,h3,h4')){
        const cell=a.closest('td');
        const head=cell?.closest('table')?.querySelector('thead tr:last-child,tr:has(th)')?.cells?.[cell.cellIndex];
        if(!/^(题名|标题|论文标题|文献标题|篇名)$/.test(headingKey(cellText(head))))continue;
      }
      if(name && !items.has(address)){
        const fields=readRow(container,cache);
        const db=u.searchParams.get('dbcode')||u.searchParams.get('dbCode')||u.searchParams.get('dbname')||'';
        const checkedOnPage=!!container.querySelector('input[type="checkbox"]:checked,[role="checkbox"][aria-checked="true"]');
        const detailURL=proxy?address:u.href;
        const journalURL=journalFrom(container,location.href,fields.source);
        const localTags=journalLabels(container);
        if(localTags.length)fields.level=localTags.join(' · ');
        items.set(address,{name,address,author:firstAuthor(container),db,checkedOnPage,detailURL,journalURL,...fields});
      }
    }
    return [...items.values()];
  }
  let pausedLogin,articleReturn=null;
  function watchBatchAuth(){
    // 仅在用户从暂停行打开学校版论文页后，返回时重新检查这一篇的详情。
    list.addEventListener('click',event=>{
      if(!event.isTrusted)return;
      const link=event.target.closest('a');
      const row=link&&rows.find(r=>schoolPageLink(r.address)===link.href&&r.reason.contains(link)&&r.state.textContent==='已暂停');
      if(row)articleReturn={row,node:log.firstChild,ready:false};
    });
    function returned(){
      if(document.hidden)return;
      if(articleReturn){articleReturn.ready=true;checkArticleReturn();}
    }
    window.addEventListener('focus',returned);
    document.addEventListener('visibilitychange',returned);
    window.addEventListener('pageshow',e=>{if(e.persisted)returned();});
    watchAuth(false);
  }
  async function checkArticleReturn(){
    if(!articleReturn?.ready||busy||document.hidden)return;
    const {row,node}=articleReturn;
    articleReturn=null;
    if(!rows.includes(row)||row.reason.hidden||row.state.textContent!=='已暂停')return;
    const original=location.href;
    busy=true;infoTask=true;stopped=false;refreshBatch();
    try{
      if(!await verify()||stopped||original!==location.href)return;
      const page=await request(row.address);
      if(stopped||original!==location.href||!/^\/kcms2?\//i.test(parts(page.url)?.path||''))return;
      const doc=parseHTML(page.body);
      if(!matchesArticle(doc,row.name))fail('论文详情 · 返回的题名不一致，已停止。');
      const types=format.value==='auto'?['PDF','CAJ']:[format.value];
      if(!types.some(fmt=>fileLink(doc,page.url,fmt)))fail('论文详情 · 未找到所选格式的链接。');
      row.reason.hidden=true;row.reason.replaceChildren();row.state.textContent='可重试';
      if(log.firstChild===node&&node?.nodeType===3){
        if(row.pauseMessage&&node.data.endsWith(row.pauseMessage))
          node.data=node.data.slice(0,-row.pauseMessage.length)+'已核对学校版论文页。请点击「下载 ZIP」重试。';
      }
    }catch(e){
      e=await confirmAccessError(e);
      if(authState==='ok'&&original===location.href&&!stopped){
        if(row.reason.firstChild)row.reason.firstChild.textContent=describe(e);
        if(log.firstChild===node&&node?.nodeType===3&&row.pauseMessage&&node.data.endsWith(row.pauseMessage)){
          node.data=node.data.slice(0,-row.pauseMessage.length)+describe(e);
          row.pauseMessage=describe(e);
        }
      }
    }
    finally{busy=false;infoTask=false;stopped=false;paintAuth();syncRows();}
  }
  function updateBatchAuth(){
    if(busy)return;
    if(articleReturn?.ready&&!document.hidden)queueMicrotask(checkArticleReturn);
    if(authState==='login'||authState==='blocked'){
      const node=log.firstChild;
      if(node?.nodeType===3 && authNote && node.data.endsWith(authNote)){
        // 入口的当前提示只在顶栏显示，底部保留本批已保存的文件数量。
        const prefix=node.data.slice(0,-authNote.length);
        pausedLogin={node,prefix,row:rows.find(r=>r.box.checked&&r.state.textContent==='已暂停'&&r.reason.hidden)};
        node.data=prefix;
      }
    }else if(authState==='ok'){
      if(!pausedLogin)return;
      const {node,prefix,row}=pausedLogin;
      pausedLogin=null;
      if(node===log.firstChild&&node.data===prefix){
        log.textContent=prefix+'学校会话已恢复。请点击「下载 ZIP」继续。';
      }
      if(row?.state.textContent==='已暂停'&&row.reason.hidden)row.state.textContent='可重试';
    }
  }
  function refreshBatch() {
    if(!manager) return;
    updateBatchAuth();
    const count=rows.filter(x=>x.box.checked).length;
    summary.textContent='本页 '+rows.length+' 篇　已选 '+count+' 篇';
    allBox.indeterminate=!!count && count!==rows.length;
    allBox.checked=!!count && count===rows.length;
    authText.textContent=authState==='ok'||authState==='idle'?'':('全文下载 · '+authNote);
    loginLink.hidden=authState!=='login' && authState!=='blocked';
    trigger.textContent=busy?'查看进度':'批量下载 · '+rows.length;
    const inReader=!!reader&&!reader.hidden;
    start.disabled=busy||!['idle','ok'].includes(authState)||!count||inReader;
    if(authLink)authLink.disabled=busy||authState==='pending';
    if(copyRefs){
      importChecks.disabled=busy||inReader;
      peekRefs.disabled=busy||!count||inReader;
      copyRefs.textContent=inReader?'复制预览内容':'复制参考文献';
      exportType.disabled=busy||inReader;
      citeStyle.disabled=numberRefs.disabled=busy;
      peekRefs.hidden=inReader;
      exportType.parentElement.hidden=inReader;
      indexButton.hidden=inReader;
      journalNotice.style.display=inReader?'none':'';
    }
    for(const btn of headButtons.values()) btn.disabled=busy;
    start.textContent=busy&&!infoTask?'处理中…':'下载 ZIP'+(count?'（'+count+'）':'');
    cancel.hidden=!busy;
    format.disabled=allBox.disabled=busy||inReader;
    for(const item of rows) item.box.disabled=busy;
    journalControls(inReader);
    refreshDetails(inReader);
  }
  function syncRows() {
    if(busy) return;
    const next=visibleRows();
    if(!manager && !next.length) return;
    if(!manager) buildManager();
    const same=next.length===rows.length&&next.every((r,i)=>r.address===rows[i].address&&r.name===rows[i].name);
    if(same) {
      let changed=false;
      next.forEach((n,i)=>{
        const row=rows[i];
        row.detailURL=n.detailURL;
        if(n.journalURL!==row.original.journalURL){
          row.original.journalURL=n.journalURL;
          row.journalURL=n.journalURL||row.detailJournalURL||'';
          row.journalStatus='';row.journalTags=null;changed=true;
        }
        for(const key of Object.keys(columns)){
          if(n[key]!==row.original[key]){
            const fromDetail=row.checkedDetail&&row[key]!==row.original[key];
            row.original[key]=n[key];
            if(!fromDetail||!row[key]||['quote','downloads','date'].includes(key)&&n[key])row[key]=n[key];
            changed=true;
          }
        }
        if(changed) paintRow(row);
      });
      if(changed && sortKey) arrange();
      if(changed){refreshBatch();if(!panel.hidden)queueJournals();}
      return;
    }
    const previous=new Map(rows.map(r=>[r.address+'\n'+r.name,r]));
    if(reader&&!reader.hidden)backToList();
    announce('');
    list.querySelectorAll('.paper,.reason').forEach(n=>n.remove());
    if(!next.some(r=>previous.has(r.address+'\n'+r.name)))detailBlocked=false;
    rows=next;
    for(const row of rows){
      row.original={...row};
      const prev=previous.get(row.address+'\n'+row.name);
      if(prev?.detailFailure){
        row.detailFailure=prev.detailFailure;row.skippedDetail=prev.skippedDetail;
      }
      if(prev?.checkedDetail){
        row.detailJournalURL=prev.detailJournalURL;
        row.journalURL ||= row.detailJournalURL||'';
        for(const k of [...Object.keys(columns),'place','publisher','pubyear']) {
          if(!row[k]||row[k]===prev.original[k]) row[k]=prev[k];
        }
        row.checkedDetail=true;
      }
      const line=row.line=add('label',list,'','paper grid');
      row.box=add('input',line);
      row.box.type='checkbox';
      row.box.checked=!!prev?.box.checked;
      row.box.onchange=selectionChanged;
      const info=add('div',line,'','info');
      const text=add('div',info,row.name,'name');
      text.title=row.name;
      const by=add('div',info,'','by');
      row.typeTag=add('span',by,'','typeTag');
      row.byline=add('div',by,'','byline');
      row.tags=add('div',info,'','tags');
      const journal=add('div',line,'','journal');
      row.values={source:add('div',journal,'','source')};
      row.levelNode=add('div',journal,'','level');
      for(const key of ['date','quote','downloads']) row.values[key]=add('div',line,'',key);
      const cell=add('div',line,'','statusCell');
      row.state=add('small',cell,'','state');
      row.detailState=add('small',cell,'','detailState');
      row.reason=add('div',list,'','reason');
      row.reason.hidden=true;
      paintRow(row);
    }
    arrange();
    log.textContent=rows.length?'':'当前页暂未识别到可下载的论文。';
    progress.hidden=true;
    refreshBatch();
    if(!panel.hidden)queueJournals();
  }
  async function runBatch() {
    if(busy || !['idle','ok'].includes(authState)) return;
    const queue=orderedRows().filter(r=>r.box.checked);
    if(!queue.length) return;
    busy=true; stopped=false;batchStartURL=location.href;
    refreshBatch();
    let files=[],count=0,skipped=0,total=0,vol=0,saved=0,manual=0,error='',active;
    const fmt=format.value;
    const flush=async()=>{
      if(!files.length) return;
      log.textContent='正在保存第 '+(vol+1)+' 个 ZIP…';
      const bundle=zip(files);
      if (await saveFile(bundle,'甘政法知网-'+Date.now()+'-'+(++vol)+'.zip',batchSaves)) saved++;
      else manual++;
      files=[];total=0;
    };
    progress.hidden=false;
    progress.max=queue.length;progress.value=0;
    for(const item of queue) {
      item.state.textContent='待下载';
      item.reason.hidden=true;
      item.reason.replaceChildren();
    }
    try {
      for(const item of queue){
        active=item;
        if(stopped||location.href!==batchStartURL) {stopped=true;break;}
        if(!visibleRows().some(r=>r.address===item.address && r.name===item.name)) {stopped=true;break;}
        item.state.textContent='核验中';
        log.textContent='正在处理第 '+(count+skipped+1)+' / '+queue.length+' 篇';
        if(!(await verify())){error=authNote;break;}
        if(stopped) break;
        const page=await request(item.address);
        if(!parts(page.url)||!/^\/kcms2?\//i.test(parts(page.url).path)) fail('学校未返回论文详情页。');
        const doc=parseHTML(page.body);
        if(loginForm(doc))requireLogin('登录表单');
        if(!doc.querySelector(OPERATE) && /请输入验证码|滑动验证|安全验证|下载受限|下载量已达/.test(doc.textContent))
          fail('知网要求验证或限制下载，已暂停。');
        if(!matchesArticle(doc,item.name)){
          const remote=title(doc);
          if(!doc.querySelector(OPERATE) && !doc.querySelector(TITLE))
            fail('学校返回的页面无法识别为论文详情，已暂停。请检查学校入口。');
          item.state.textContent='已跳过';
          item.reason.hidden=false;
          add('div',item.reason,remote?'详情页题名与上方不符，未下载。详情页显示「'+remote.slice(0,200)+'」':'详情页未提供可核对的题名，未下载。');
          const link=add('a',item.reason,'查看学校版详情');
          link.href=item.address;link.target='_blank';link.rel='noopener noreferrer';
          skipped++;
        } else {
          const type=fmt==='auto' ? (fileLink(doc,page.url,'PDF')?'PDF':'CAJ') : fmt;
          const link=fileLink(doc,page.url,type);
          if(!link) fail('本篇未找到所选格式的授权链接。');
          if(stopped||location.href!==batchStartURL){stopped=true;break;}
          item.state.textContent='下载中';
          const bytes=await fetchFile(link,page.url,type,item.name);
          files.push({name:filename(item.name,type,firstAuthor(doc)||item.author),bytes});total+=bytes.byteLength;
          item.state.textContent=type+' ✓';item.box.checked=false;
          count++;
        }
        progress.value=count+skipped;active=null;
        if(total>=192*1024*1024) await flush();
        if(count+skipped<queue.length){
          log.textContent='已获取 '+count+' 篇，跳过 '+skipped+' 篇，稍后继续…';
          for(let i=0;i<20&&!stopped;i++) await new Promise(resolve=>setTimeout(resolve,250));
        }
      }
    } catch(e) {
      e=await confirmAccessError(e);
      error=describe(e);
      if (active && authState==='ok' && (e?.checkArticle||/人工验证|验证码|安全验证|知网要求登录或验证/.test(error))) {
        active.pauseMessage=error;
        active.state.textContent='需人工验证';
        active.reason.hidden=false;
        active.reason.replaceChildren();
        add('div',active.reason,e?.checkArticle?error:'请在学校版论文页核对访问权限或完成验证，返回此处重新点击“下载 ZIP”。');
        const link=add('a',active.reason,'打开学校版论文页');
        link.href=schoolPageLink(active.address);
        link.target='_blank';
        link.rel='noopener noreferrer';
      }
    } finally {
      if(active) active.state.textContent=error?'已暂停':'已停止';
      for(const r of rows) if(r.state.textContent==='待下载') r.state.textContent='';
      try {
        await flush();
        const message=(count?'已打包 '+count+' 篇。':'')+
          (saved?'已保存 '+saved+' 个 ZIP，可按 Ctrl+J 查看。':'')+
          (manual?'有 '+manual+' 个 ZIP 待手动保存，请点击下方链接。':'')+
          (skipped?'跳过 '+skipped+' 篇，已保留勾选，请核对题名。':'')+
          (error|| (stopped?'已停止。':''));
        log.textContent=message;
        if (error && active?.address && active.reason.hidden && authState==='ok') {
          const open=add('button',log,'打开学校版论文页');
          open.type='button';
          open.title='在学校代理页面完成人工验证或检查下载权限';
          open.onclick=()=>GM_openInTab(schoolPageLink(active.address),{active:true,insert:true,setParent:true});
        }
      } catch {log.textContent='本地打包失败，请减少勾选数量后重试。';}
      busy=false;
      paintAuth();
      if(sortKey) arrange();
      syncRows();
    }
  }
  function buildManager(){
    manager=document.createElement('div');
    manager.id='gs-cnki-manager';
    manager.style.cssText='all:initial!important;position:fixed!important;right:26px!important;bottom:32px!important;z-index:2147483640!important';
    const shadow=manager.attachShadow({mode:'open'});
    document.body.append(manager);
    add('style',shadow,[
      '*{box-sizing:border-box;font:14px/1.55 system-ui,"Microsoft YaHei",sans-serif;color:#183b36} [hidden]{display:none!important}',
      'button,select{border:0;padding:9px 14px;border-radius:9px;cursor:pointer;background:#edf4f1;color:#0c5848;font-weight:600}',
      'button:hover{filter:brightness(.95)}button:disabled{cursor:default;opacity:.55}input,progress{accent-color:#09694f}input{width:16px;height:16px;margin:0;flex-shrink:0}',
      'section{background:white;border-radius:17px;border:1px solid #c9ddd6;box-shadow:0 16px 56px #0a312d36;width:min(1060px,calc(100vw - 46px));max-height:calc(100vh - 66px);display:flex;flex-direction:column;overflow:auto}',
      'header,nav,footer,.paper{display:flex;gap:11px;align-items:center;justify-content:space-between;padding:14px 18px;flex-wrap:wrap}',
      'header{background:#f3f8f5}strong{font-size:18px;font-weight:700;flex:1}.logo{width:32px;height:32px}header button:last-child{padding:4px 9px;font-size:18px}',
      'main{overflow:auto;max-height:55vh;min-height:100px;border-block:1px solid #e3ece7}label{cursor:pointer;display:flex;align-items:center;gap:8px}.paper{padding:13px 18px;border-bottom:1px solid #eff3f1}.paper:hover,.paper:has(:checked){background:#eff9f4}',
      '.grid{display:grid;align-items:center;grid-template-columns:18px minmax(225px,1fr) minmax(110px,17%) 108px 74px 74px 66px;gap:12px;min-width:830px}.cols{position:sticky;top:0;background:#f2f6f5;padding:8px 18px;z-index:1;border-bottom:1px solid #dce8e4}.cols button,.cols div{padding:2px 0;background:none;font-size:13px;font-weight:600;color:#49655f;text-align:left}.cols button:hover,.cols .sorted{color:#006e51;text-decoration:underline}',
      '.grid>*{overflow-wrap:anywhere}.name{font-weight:550;color:#163a34}.byline,.tags{font-size:12px;color:#5b736c;margin-top:3px}.info{min-width:0}.tags{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.source,.date,.quote,.downloads{font-size:13px;font-variant-numeric:tabular-nums}.quote,.downloads,.cols button:nth-child(5),.cols button:nth-child(6){text-align:right}.level{font-size:11px;color:#066349;margin-top:3px}.state,.cols div:last-child{text-align:center}.state:empty:after{content:"—";color:#879f98}.level:empty,.tags:empty{display:none}footer .primary{flex:0 1 220px;margin-left:auto}nav>span{flex:1}',
      '.paper span{flex:1;overflow-wrap:anywhere}small{font-size:12px;color:#17654e}nav span{font-size:13px;color:#506762}select{font-size:13px;padding:6px}',
      '.reason{padding:8px 18px 10px 45px;background:#fff7e8;overflow-wrap:anywhere}.reason div{font-size:13px;color:#855118}.reason a{display:inline-block;margin:4px 0 0}',
      'p,a{margin:10px 18px 0;font-size:13px;color:#526d65}a{font-weight:bold;color:#05634e}p:empty{display:none}progress{width:calc(100% - 36px);margin:12px 18px 0;height:8px}',
      '.primary,.trigger{background:#09654f;color:white;flex:1}.trigger{box-shadow:0 5px 18px #16483840;border-radius:24px;padding:12px 20px;font-size:15px}'+authCSS+saveCSS
    ].join(''));
    add('style',shadow,[
      'section{width:min(1112px,calc(100vw - 44px));max-height:calc(100dvh - 58px)}header{padding:13px 19px}nav{padding:11px 19px 7px}nav>span{margin-left:9px;color:#3c665b}.level div{font-size:11px;color:#226752}.level .pages{color:#566d66}.importChecks{background:transparent;font-size:12px;font-weight:500;border:1px solid #d8e3de;padding:4px 8px}.ver{font-size:12px;font-weight:500;color:#527167;margin-left:9px}.cols button,.cols div{white-space:nowrap}',
      'footer{padding:10px 18px 14px}main{flex:1 1 auto;max-height:53vh;scrollbar-gutter:stable}.grid{grid-template-columns:18px minmax(200px,1fr) minmax(95px,16%) 102px 62px 86px 59px;gap:11px;min-width:0}',
      '.tools,.cite,.outputs,.by,.readerTop{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.tools,.readerTop{justify-content:space-between}.tools{padding:5px 18px 13px}.tools button,.tools select,.reader button{font-size:13px;padding:7px 11px;border-radius:7px}.tools select{border:1px solid #d3e3dd;background:white;padding:6px 7px}.tools .copyRefs{background:#075b4d;color:white}.peek{background:transparent;border:1px solid #d3e3dd}.cols{background:#edf3f2;box-shadow:0 1px 0 #d7e7e1}.cols button{font-variant-numeric:tabular-nums;white-space:nowrap}',
      '.paper{padding:12px 18px}.paper:has(:checked){box-shadow:inset 3px 0 #09725c}.paper .by{gap:5px;flex-wrap:nowrap;margin-top:4px}.byline{margin:0}.by .typeTag{flex:0 0 auto;font:500 11px/18px system-ui;background:#e4eeff;color:#295698;border-radius:4px;padding:0 5px}.date,.quote,.downloads{font-variant-numeric:tabular-nums}.quote{font-weight:600;color:#135f51}.reader{padding:13px 18px;background:#f5f9f7;border-block:1px solid #e1ebe8;overflow:auto}.readerTop b{font-size:15px;font-weight:650}.reader .hint{color:#765017;font-size:13px;margin:5px 0 11px}',
      '.reader textarea{display:block;resize:vertical;background:white;padding:12px 15px;font-size:14px;line-height:1.85;width:100%;height:clamp(135px,32vh,390px);border-radius:8px;border:1px solid #bad3cb}.notice{color:#085640;margin:0 18px 10px;padding:7px 10px;border-radius:6px;background:#e6f5ec}.notice:not([hidden])~p:empty{display:none}button:focus-visible,select:focus-visible,textarea:focus-visible,input:focus-visible{outline:2px solid #218469;outline-offset:2px}',
      '@media(max-width:940px){.grid{grid-template-columns:18px minmax(130px,1fr) 96px 96px 49px 72px 51px;gap:7px}.cols button,.cols div,.source,.date,.quote,.downloads{font-size:12px}.paper,.cols{padding-inline:12px}.name{font-size:13px}}',
      '@media(max-width:800px){.cols{display:flex;justify-content:space-between;flex-wrap:wrap}.cols div{display:none}.paper{display:grid;grid-template-columns:18px 1fr 1fr 1fr;gap:6px 10px}.paper input{grid-row:1;grid-column:1}.info{grid-row:1;grid-column:2/5}.journal{grid-column:2/4;display:flex;flex-wrap:wrap;column-gap:6px}.date{grid-column:4;text-align:right}.quote{grid-column:2}.downloads{grid-column:3}.quote,.downloads{text-align:left}.quote:before{content:"被引 "}.downloads:before{content:"下载 "}.state{text-align:right}.state:empty:after{content:""}.tools,header,footer,nav{padding-inline:12px}.tools button,.tools select{padding:5px 7px;font-size:12px}.tools,.cite,.outputs{gap:5px}footer .primary{flex:1 1 auto}main{min-height:135px}header strong{font-size:16px}.logo{width:24px;height:24px}}'
    ].join(''));
    add('style',shadow,[
      '.indexes{display:flex;gap:4px;flex-wrap:wrap;align-items:center;margin:4px 0}.indexes:empty{display:none}.indexes .index{display:inline-block;flex:none;padding:2px 6px;border-radius:5px;background:#edf1ff;color:#415787;font:600 11px/1.55 system-ui,"Microsoft YaHei",sans-serif}.indexes .core{background:#ffecd8;color:#914713}.indexes .cssci{background:#daedff;color:#12519c}.indexes .ext{background:#f2e8ff;color:#7134a2}.indexes .neutral{font-weight:400;color:#63736a;background:#f0f2f1}.indexes a{font-size:11px;margin:0;color:#356959;text-decoration:none;padding:0 2px}.indexes a:hover{text-decoration:underline}.tools select{max-width:183px}.journal{min-width:0}.journal .source{font-weight:500}.grid{grid-template-columns:18px minmax(190px,1fr) minmax(125px,21%) 100px 57px 76px 56px}.cols button:nth-child(3){text-align:left}.notice{overflow-wrap:anywhere}',
      '@media(max-width:800px){.grid{grid-template-columns:18px 1fr 1fr 1fr}.journal .indexes{width:100%}.tools select{max-width:145px}}'
    ].join(''));
    add('style',shadow,'.number{gap:5px;font-size:13px;margin:0 5px 0 2px}.number input{width:14px;height:14px}.readerTop{justify-content:flex-end}.readerTop b{margin-right:auto}.reader .hint{color:#426157}.hint details{margin-top:4px}.hint summary{cursor:pointer;color:#89510f;font-size:13px}.issues{margin-top:6px;max-height:100px;overflow:auto}.issues div{font-size:13px;color:#795023;overflow-wrap:anywhere}.reader textarea{min-height:100px}.cite .number{white-space:nowrap}');
    add('style',shadow,[
      '.statusCell{text-align:center}.statusCell .state:empty,.statusCell .state:not(:empty)+.detailState{display:none}.detailState.warn{color:#95500a}.detailState:empty:after{content:"—";color:#879f98}',
      '.detailBar{flex:1 1 320px;min-width:0}.detailBar span,.detailBar summary{font-size:13px;color:#46665c;font-variant-numeric:tabular-nums}.detailBar details:not([open]){display:inline-block}.detailBar summary{cursor:pointer;font-weight:600;color:#8a4b0c;padding-left:8px}.detailBar details[open] summary{padding-left:0}.detailBar .issues{max-height:min(14vh,110px);padding:5px 9px;background:#fff8ee;border-radius:6px}.detailAction{font-size:13px;padding:8px 12px}.reader textarea:read-only{background:#f3f7f6;color:#536f67}'
    ].join(''));
    trigger=add('button',shadow,'批量下载','trigger');
    panel=add('section',shadow);panel.hidden=true;
    const head=add('header',panel);
    const icon=add('img',head,'','logo');icon.alt='';icon.src=ICON;
    add('span',add('strong',head,'甘法大知网助手'),'3.2.9','ver');
    authButton(head);
    const close=add('button',head,'×');close.title='收起';
    close.onclick=()=>{panel.hidden=true;trigger.hidden=false;};
    trigger.onclick=()=>{syncRows();panel.hidden=false;trigger.hidden=true;refreshBatch();queueJournals();};
    authText=add('p',panel);
    authText.setAttribute('role','status');
    loginLink=add('a',panel,'打开学校入口');loginLink.href=SCHOOL+'/';loginLink.target='_blank';loginLink.rel='noopener noreferrer';
    const nav=add('nav',panel);
    const label=add('label',nav);
    allBox=add('input',label);allBox.type='checkbox';add('span',label,'本页全选');
    allBox.onchange=()=>{rows.forEach(r=>{r.box.checked=allBox.checked;});selectionChanged();};
    importChecks=add('button',nav,'导入网页勾选','importChecks');
    importChecks.title='将知网当前页已勾选的论文加入面板，保留已有选择';
    importChecks.onclick=e=>{
      if(!e.isTrusted||busy||!reader.hidden)return;
      syncRows();
      const checked=new Set(visibleRows().filter(r=>r.checkedOnPage).map(r=>r.address));
      let added=0;
      for(const r of rows) if(checked.has(r.address)&&!r.box.checked){r.box.checked=true;added++;}
      selectionChanged();
      announce(checked.size?'网页已选 '+checked.size+' 篇，新增 '+added+' 篇。':'当前页没有识别到勾选项，请在面板中直接勾选。');
    };
    summary=add('span',nav);
    format=add('select',nav);format.title='下载格式';
    for(const [key,s] of [['auto','PDF 优先'],['PDF','仅 PDF'],['CAJ','仅 CAJ']]) add('option',format,s).value=key;
    indexButton=add('button',nav,'重查期刊标签','importChecks');
    indexButton.title='打开面板会自动查询北大核心、CSSCI 等。只重查未读到标签的刊页，同刊只查一次。发表当年的收录情况请另核。';
    indexButton.onclick=e=>{if(e.isTrusted)queueJournals(true);};
    buildTools(panel);
    journalNotice=add('p',panel,'','notice');journalNotice.hidden=true;
    journalNotice.setAttribute('role','status');
    watchJournalResults();
    list=add('main',panel);
    const header=add('div',list,'','cols grid');
    add('div',header);
    add('div',header,'题名 / 作者');
    for(const [key,name] of [['source','来源 / 收录'],['date','发表日期'],['quote','被引'],['downloads','下载次数']]){
      const b=add('button',header,name+' ↕');
      b.dataset.label=name;b.title='点击排序，再点切换方向，第三次恢复原序';
      b.onclick=()=>{
        if(busy) return;
        if(sortKey!==key) {sortKey=key;descending=true;}
        else if(descending) descending=false;
        else sortKey='';
        arrange();list.scrollTop=0;
      };
      headButtons.set(key,b);
    }
    add('div',header,'状态');
    buildReader(panel);
    progress=add('progress',panel);progress.hidden=true;
    log=add('p',panel);log.setAttribute('role','status');
    batchSaves=add('div',panel);
    const foot=add('footer',panel);
    buildDetailBar(foot);
    cancel=add('button',foot,'停止');cancel.onclick=()=>{stopped=true;log.textContent=infoTask?'已停止排队。':'已停止排队，正在整理已获取的文件。';};
    start=add('button',foot,'下载 ZIP','primary');start.onclick=e=>{if(e.isTrusted){announce('');runBatch();}};
    if(!initialized){initialized=true;watchBatchAuth();}
    paintAuth();
  }
  if(location.origin===PUBLIC_NAVI&&/^\/knavi\//i.test(location.pathname)){publishJournal();return;}
  if (!current || (SCHOOL_PAGE && !parts(location.href))) return;
  function render(){
    if(isDetail){
      mount();
      if(bar&&!initialized){initialized=true;watchAuth(true); }
    } else syncRows();
  }
  if(!isDetail && !/^\/(?:kns8s?|starter|kns|search|newsearch)(?:\/|$)/i.test(current) && !/知网|CNKI/i.test(document.title) && !document.querySelector('.result-table-list')) return;
  render();
  let timer;
  new MutationObserver(()=>{
    if(timer) return;
    timer=setTimeout(()=>{timer=null;render();},300);
  }).observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['data-count','data-cited','data-download','data-value','title','href']});
})();
