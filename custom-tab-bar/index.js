// custom-tab-bar/index.js
// 引入全局函数
const app = getApp()
Component({
  /**
   * 组件的初始数据
   */
  data: {
    selected: 0,
    color: "#afafaf",
    selectedColor: "#1E90FF",
    backgroundColor: "#F7F8F8",
    list: [
      {
        pagePath: "/pages/home/home",
        text: "首页",
        iconPath:'/icon/shouye_1.png',
        selectedIconPath: '/icon/shouye_click.png'
      },
      {
        pagePath: "/pages/programme/programme",
        text: "日程",
        iconPath:'/icon/richeng.png',
        selectedIconPath: '/icon/richeng_click.png'
      },
      {
        pagePath: "/pages/phrambot/phrambot",
        text: "药灵",
        iconPath:'/icon/phrambot.png',
        selectedIconPath: '/icon/phrambot_click.png',
        // bulge: true
      },
      {
        pagePath: "/pages/box/box",
        text: "药箱",
        iconPath:'/icon/yaoxiang.png',
        selectedIconPath: '/icon/yaoxiang_click.png'
      },
      {
        pagePath: "/pages/my/my",
        text: "我的",
        iconPath:'/icon/wode.png',
        selectedIconPath: '/icon/wode_click.png'
      }
    ]
  },
  ready: function() {
    this.setData({
      selected: app.globalData.selected
    })
  },
  /**
   * 组件的方法列表
   */
  methods: {
    switchTab(e) {
      console.log(e);
      const data = e.currentTarget.dataset;
      const url = data.path;
      app.globalData.selected = data.index;
      wx.switchTab({url})
    }
  // },
  // switchTab:function(e){
  //   const path = e.currentTarget.dataset.path; // 获取data-path中配置的路径
  //   const index = e.currentTarget.dataset.index; // 获取data-index中配置的索引
  //   wx.switchTab({
  //     url: path,
  //   });
  //   // 可以在这里更新选中状态
  //   this.setData({
  //     selected: index
  //   });
  }
})
