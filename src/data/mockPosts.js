export const ROLES = {
  parent: { key: 'parent', label: '親', name: 'ママ' },
  child: { key: 'child', label: '子', name: 'ハナ' },
  teacher: { key: 'teacher', label: '先生', name: 'やまだ先生' },
};

export const ROLE_ORDER = ['parent', 'child', 'teacher'];

export const initialPosts = [
  {
    id: 'p1',
    role: 'child',
    type: 'self',
    text: '雨上がりのアスファルトに、虹みたいな色がにじんでた。油がうかんでるんだと、お父さんが教えてくれた。',
    date: '2026-05-28',
  },
  {
    id: 'p2',
    role: 'parent',
    type: 'other',
    text: 'ハナが学校から帰ってきて、すぐに庭のダンゴムシを観察してた。「丸まると目がどこにあるかわからなくなる」って真剣に言ってて、こっちが学ばされた。',
    date: '2026-05-28',
  },
  {
    id: 'p3',
    role: 'teacher',
    type: 'other',
    text: '今日の図工で、ハナさんは絵の具を混ぜずに、紙の上で重ねて色を作っていました。発想がやわらかいなと思いました。',
    date: '2026-05-28',
  },
  {
    id: 'p4',
    role: 'child',
    type: 'self',
    text: '電車のドアの上のランプ、止まるときに片方ずつ消える。気づいたら他のお客さんも見てた。',
    date: '2026-05-27',
  },
  {
    id: 'p5',
    role: 'parent',
    type: 'self',
    text: 'スーパーで、買うつもりじゃなかった豆腐を娘がカゴに入れていた。「お父さんが今日はあったかいの食べたいって言ってた」と。よく聞いてる。',
    date: '2026-05-27',
  },
  {
    id: 'p6',
    role: 'teacher',
    type: 'self',
    text: '校庭の桜の木、葉っぱだけになっても子どもたちが下に集まる。木そのものに居場所感があるんだと思う。',
    date: '2026-05-26',
    broadcast: true,
  },
  {
    id: 'p7',
    role: 'child',
    type: 'other',
    text: 'ママが洗濯物をたたむとき、いつも靴下を二回さわってからペアにする。「手ざわりで合わせてる」らしい。すごい。',
    date: '2026-05-26',
  },
];
