(() => {
  'use strict';
  const data = window.gloveAudit;
  const byId = id => document.getElementById(id);
  const safe = value => String(value).replace(/[&<>"']/g, x => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[x]));
  const pct = p => (p*100).toFixed(1)+'%';

  function caseChart(c) {
    const bars = c.chart === 'bar';
    return '<dl class="case-chart'+(bars?' case-bars':'')+'">'+c.values.map(item =>
      '<div><dt>'+safe(item.label)+'</dt><dd>'+safe(item.detail)+'</dd>'+
      (bars?'<meter min="0" max="1" value="'+Number(item.ratio)+'" aria-label="'+safe(item.label+' '+item.detail)+'"></meter>':'')+
      '</div>').join('')+'</dl>';
  }

  byId('recommendation').textContent = data.recommendation;
  byId('audit-comparison').innerHTML = data.datasets.map(d => '<article class="panel padded audit-card" id="'+safe(d.name.toLowerCase())+'">'+
    '<header><h3>'+safe(d.name)+'</h3><span class="verdict '+safe(d.tag)+'">'+safe(d.disposition)+'</span></header>'+
    '<p class="population">'+safe(d.volume)+' · '+safe(d.duration)+'<br>'+safe(d.auditCount)+'</p>'+
    '<p class="audit-hour-badge">'+safe(d.briefHours)+'</p><dl>'+[
      ['优势',d.advantage],['主要缺点',d.problem],['适合怎么用',d.use]
    ].map(([key,value])=>'<div><dt>'+key+'</dt><dd>'+safe(value)+'</dd></div>').join('')+'</dl></article>').join('');
  byId('audit-coverage').innerHTML = '<div class="scroll"><table class="audit-coverage-table"><thead><tr>'+['数据集','配对发布量','工程覆盖','按当前口径可入选'].map(name=>'<th scope="col">'+name+'</th>').join('')+'</tr></thead><tbody>'+
    data.datasets.map(d=>'<tr><td>'+safe(d.name)+'</td><td>'+safe(d.volume)+'</td><td>'+safe(d.engineering)+
      (d.maskCoverage==null?'':'<div class="hour-track" aria-hidden="true"><i style="width:'+pct(d.maskCoverage)+'"></i></div>')+
      '</td><td>'+safe(d.effective)+'</td></tr>').join('')+'</tbody></table></div><p class="audit-caption">'+safe(data.coverageNote)+'</p>';
  byId('audit-cases').innerHTML = data.cases.map(c=>'<article class="panel padded evidence-card"><div class="evidence-heading"><span class="verdict '+safe(c.className)+'">'+safe(c.label)+'</span><h3>'+safe(c.title)+'</h3></div>'+
    caseChart(c)+'<p>'+safe(c.note)+'</p><p class="audit-caption"><a href="'+safe(c.source)+'">发布方数据</a></p></article>').join('');
  byId('audit-scores').innerHTML = '<div class="audit-score-grid">'+data.datasets.map(d=>'<article><h3>'+safe(d.name)+' · '+safe(d.scoreDenominator)+'</h3>'+
    Object.entries(d.scores).map(([key,values])=>{
      const total = values.reduce((sum,n)=>sum+n,0);
      return '<div class="audit-score"><span>'+safe(key)+'</span><div class="audit-score-bar" aria-hidden="true">'+
        values.map(n=>'<i style="width:'+(total?100*n/total:0)+'%"></i>').join('')+
        '</div><span class="audit-score-numbers" aria-label="2分、1分、0分、未知各'+values.join('、')+'条">'+values.join(' / ')+'</span></div>';
    }).join('')+'</article>').join('')+'</div><p class="audit-caption">每行自左至右为 2 分、1 分、0 分、未知。'+safe(data.secondReading)+'</p>';
  byId('audit-agreement').innerHTML = ['A1','A2','A3','A4','A5'].map(key=>'<tr><th scope="row">'+key+'</th>'+
    data.datasets.map(dataset=>{
      const result = data.agreement[dataset.name][key];
      if (!result || !result.comparable) return '<td>—</td>';
      return '<td>'+result.matches+'/'+result.comparable+' · κ '+(result.kappa==null?'—':result.kappa.toFixed(2))+'</td>';
    }).join('')+'</tr>').join('');
  byId('audit-metrics').innerHTML=data.metrics.map(row=>'<tr><th scope="row">'+safe(row[0])+'</th>'+row.slice(1).map(v=>'<td>'+safe(v)+'</td>').join('')+'</tr>').join('');
  byId('audit-links').innerHTML=data.datasets.map(d=>'<div><strong>'+safe(d.name)+'</strong><ul>'+d.links.map(([label,path])=>'<li><a href="'+safe(path)+'">'+safe(label)+'</a></li>').join('')+'</ul></div>').join('');

  function filterSamples() {
    const corpus = byId('sample-corpus').value;
    const kind = byId('sample-kind').value;
    const rows = data.samples.filter(row => (!corpus || row.corpus === corpus) && (!kind || row.kind === kind));
    byId('sample-count').textContent = '显示 '+rows.length+' 条';
    byId('audit-samples').innerHTML = rows.map(row=>'<tr><th scope="row">'+safe(row.label)+
      '<small>'+safe(row.corpus)+' · '+(row.kind==='random'?'随机':'定向')+' · '+safe(row.task)+'</small></th><td>'+
      safe(row.window)+'</td><td>'+safe(row.scores.join(' / '))+'</td><td>'+safe(row.note)+'</td></tr>').join('');
  }
  for (const id of ['sample-corpus','sample-kind']) byId(id).addEventListener('change',filterSamples);
  filterSamples();
})();
