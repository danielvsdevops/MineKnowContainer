Page({
  data: {
    hero: {
      label: 'CURRENT UNIT',
      title: 'A Day on the Farm',
      image: 'https://images.unsplash.com/photo-1546445317-29f4545e9d53?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
    },
    weeklyTasks: [
      { day: '周一', status: 'completed', statusText: '已完成' },
      { day: '周二', status: 'completed-light', statusText: '已完成' },
      { day: '周三', status: 'active', statusText: '立即开始' }
    ],
    books: [
      { name: 'The Little Prince', theme: 'teal', mockTitle: 'The Little Prince' },
      { name: 'Magic Tree House', theme: 'white', mockTitle: 'Magic Tree House' },
      { name: 'Wonder Jour...', theme: 'teal', mockTitle: 'Wonder Jour...' }
    ],
    standing: {
      totalScore: '12,480',
      students: [
        {
          name: '大米同学',
          status: '刚刚完成练习',
          progress: 80,
          points: '+20 pts',
          avatarType: 'icon'
        },
        {
          name: '小花老师',
          status: '正在学习中...',
          progress: 30,
          avatar: 'https://i.pravatar.cc/100?u=teacher',
          avatarType: 'image'
        }
      ]
    }
  },
  onLoad() {
    console.log('Page loaded');
  }
})
