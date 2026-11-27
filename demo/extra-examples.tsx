import { useMemo, useState } from 'react';
import { Badge, Button, Card, Input } from '../src/components';
import { Checkbox, Dialog, Select, Table, type TableColumn } from '../src/extra-components';
import '../src/extra.css';
import './extra-examples.css';

type FileKind = '文件夹' | '文档' | '图片' | '视频';
type DemoFile = { id: number; name: string; kind: FileKind; size: string; modified: string };

const initialFiles: DemoFile[] = [
  { id: 1, name: '家庭相册', kind: '文件夹', size: '—', modified: '2025-06-18' },
  { id: 2, name: '旅行计划.pdf', kind: '文档', size: '2.4 MB', modified: '2025-06-15' },
  { id: 3, name: '海边日落.jpg', kind: '图片', size: '4.8 MB', modified: '2025-06-12' },
  { id: 4, name: '周末记录.mp4', kind: '视频', size: '128 MB', modified: '2025-06-08' },
  { id: 5, name: '项目资料', kind: '文件夹', size: '—', modified: '2025-06-01' },
];

export function ExtraExamples() {
  const [files, setFiles] = useState<DemoFile[]>(() => [...initialFiles]);
  const [query, setQuery] = useState('');
  const [kind, setKind] = useState('全部');
  const [selected, setSelected] = useState<number[]>([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [message, setMessage] = useState('');
  const visibleFiles = useMemo(() => files.filter(file =>
    file.name.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase()) && (kind === '全部' || file.kind === kind)
  ), [files, query, kind]);
  const allVisibleSelected = visibleFiles.length > 0 && visibleFiles.every(file => selected.includes(file.id));

  const toggleVisible = (checked: boolean) => {
    const ids = visibleFiles.map(file => file.id);
    setSelected(current => checked ? Array.from(new Set([...current, ...ids])) : current.filter(id => !ids.includes(id)));
  };
  const reset = () => {
    setFiles([...initialFiles]);
    setQuery('');
    setKind('全部');
    setSelected([]);
    setDialogOpen(false);
    setMessage('已恢复初始模拟数据。');
  };
  const columns: TableColumn<DemoFile>[] = [
    { key: 'select', header: <Checkbox aria-label="选择当前筛选结果中的全部文件" checked={allVisibleSelected} disabled={!visibleFiles.length} onChange={event => toggleVisible(event.target.checked)} />, render: file => <Checkbox aria-label={`选择 ${file.name}`} checked={selected.includes(file.id)} onChange={event => { const checked = event.currentTarget.checked; setSelected(current => checked ? [...current, file.id] : current.filter(id => id !== file.id)); }} /> },
    { key: 'name', header: '名称', render: file => <span className="fn-extra-demo__filename"><span className="fn-extra-demo__file-icon" aria-hidden="true">{file.kind === '文件夹' ? '▰' : '▤'}</span>{file.name}</span> },
    { key: 'kind', header: '类型', render: file => <Badge tone={file.kind === '文件夹' ? 'info' : 'neutral'}>{file.kind}</Badge> },
    { key: 'size', header: '大小', render: file => file.size },
    { key: 'modified', header: '修改日期', render: file => file.modified },
  ];

  return <section className="fn-extra-demo" aria-label="文件管理组件示例">
    <Card title="文件管理" description="以下内容均为模拟数据，仅供演示，不连接真实 NAS。" extra={<Badge tone="info">模拟数据</Badge>}>
      <div className="fn-extra-demo__toolbar">
        <div className="fn-extra-demo__filters">
          <Input label="搜索文件" type="search" placeholder="输入文件名称" value={query} onChange={event => setQuery(event.target.value)} />
          <Select label="文件类型" value={kind} onChange={event => setKind(event.target.value)}>
            <option value="全部">全部类型</option>
            <option value="文件夹">文件夹</option>
            <option value="文档">文档</option>
            <option value="图片">图片</option>
            <option value="视频">视频</option>
          </Select>
        </div>
        <div className="fn-extra-demo__actions">
          <Button variant="danger" disabled={!selected.length} onClick={() => setDialogOpen(true)}>删除所选（{selected.length}）</Button>
          <Button onClick={reset}>重置演示</Button>
        </div>
      </div>
      <div className="fn-extra-demo__summary" aria-live="polite">显示 {visibleFiles.length} 项，共 {files.length} 项；已选择 {selected.length} 项（包括筛选后隐藏的项目）。</div>
      <div className="fn-extra-demo__table-scroll" role="region" aria-label="模拟文件列表，可横向滚动" tabIndex={0}>
        <Table aria-label="模拟文件列表" columns={columns} rows={visibleFiles} getRowKey={file => file.id} emptyContent={<span>{files.length ? '没有匹配的模拟文件，请调整搜索或筛选条件。' : '模拟文件列表为空，可重置演示恢复数据。'}</span>} />
      </div>
      <p className="fn-extra-demo__feedback" role="status">{message}</p>
    </Card>
    <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} title="删除模拟文件">
      <p className="fn-extra-demo__dialog-text">确定删除已选择的 {selected.length} 项模拟数据吗？此操作仅影响当前演示，可通过重置恢复。</p>
      <div className="fn-extra-demo__dialog-actions">
        <Button onClick={() => setDialogOpen(false)}>取消</Button>
        <Button variant="danger" onClick={() => {
          const count = selected.length;
          setFiles(current => current.filter(file => !selected.includes(file.id)));
          setSelected([]);
          setDialogOpen(false);
          setMessage(`已删除 ${count} 项模拟数据。`);
        }}>确认删除</Button>
      </div>
    </Dialog>
  </section>;
}
