// pages/home/home.js
Page({
  onShow() {
    // 双重安全校验
    if (typeof this.getTabBar === 'function' && this.getTabBar()) {
      this.getTabBar().setData({
        selected: 0 // 与组件data中的list索引对应
      });
    }
  },
  data: {
    // 本地轮播图配置
    bannerList: [
      {
        id: 1,
        imgUrl: '/images/banner1.png'
      },
      {
        id: 2,
        imgUrl: '/images/banner2.png'
      }
    ],

    // 功能卡片配置
    serviceCards: [
      {
        id: 1,
        type: 'healthRecord',
        icon: '/images/meds.png',
        title: '健康档案',
        desc: '电子病历/体检报告管理'
      },
      {
        id: 2,
        type: 'drugManagement',
        icon: '/images/health.png',
        title: '药品管理',
        desc: '扫码入库/用药提醒'
      },
      {
        id: 3,
        type: 'medicalMap',
        icon: '/images/map.png',
        title: '医疗地图',
        desc: '附近医院/药房导航'
      },
      {
        id: 4,
        type: 'camera',
        icon: '/images/shibie.png',
        title: '智能识别',
        desc: '药品扫码/病症拍照'
      }
    ]
  },

  // 卡片点击处理
  handleCardClick(e) {
    const type = e.currentTarget.dataset.type
    console.log(type)
    if (type === 'drugManagement') {
      wx.switchTab({
        url: '/pages/box/box',
      })
    }
    if (type === 'camera') {
      this.handleCameraScan()
    } else {
      wx.navigateTo({
        
        url: `/pages/${type}/index`
      })
    }
  },

  // 相机扫码功能
  handleCameraScan() {
    wx.scanCode({
      success: (res) => {
        wx.showModal({
          title: '扫码结果',
          content: res.result,
          showCancel: false
        })
      }
    })
  },

  // 跳转搜索页
  goSearch() {
    wx.navigateTo({
      url: '/pages/search/index'
    })
  }

  // onShow() {
  //   const tabBar = this.getTabBar();
  //   if (tabBar) {
  //     tabBar.setData({ selected: 0 }); // 0对应首页索引
  //     // 同步全局状态（可选）
  //     getApp().globalData.tabBarSelected = 0;
  //   }
  // }

})