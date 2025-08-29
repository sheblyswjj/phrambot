// index.js
Page({
  data: {
    medicineList: [
      {
        id: 1,
        icon: '➕',
        name: '未归类',
        stock: '20盒',
      },
      {
        id: 2,
        icon: '➕',
        name: '感冒退热',
        stock: '50盒',
        status: '必备'
      },
      {
        id: 3,
        icon: '➕',
        name: '肠胃调理',
        stock: '10个',
        status: '必备'
      },
      {
        id: 4,
        icon: '➕',
        name: '止咳化痰',
        stock: '30个',
        status: '必备'
      },
      {
        id: 5,
        icon: '➕',
        name: '抗菌消炎',
        stock: '10个',
        status: '必备'
      },
      {
        id: 6,
        icon: '➕',
        name: '跌打损伤',
        stock: '10个',
        status: '必备'
      },
      {
        id: 7,
        icon: '➕',
        name: '皮肤止痒',
        stock: '10个',
        status: '必备'
      },
      {
        id: 8,
        icon: '➕',
        name: '口腔消炎',
        stock: '10个',
        status: '必备'
      }
    ]
  },
  pageTo(){
    wx.navigateTo({
      url: '/pages/add/add',
    })
  }
})