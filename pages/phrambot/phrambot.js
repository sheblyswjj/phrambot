// pages/phrambot/phrambot.js
Page({
  data: {
    // content: '',
    // 当前登录者信息
    // login: {
    //     id: '2023',
    //     user: '大猪蹄子',
    //     avatar: 'https://img2.baidu.com/it/u=1581320883,910100018&fm=253&app=53&size=w500&n=0&g=0n&f=jpeg?sec=1686045994&t=9135844131fa04a7ad00686d88c76752'
    // },
    // 聊天信息
    // chatList: [{
    //         msgId: '2023',
    //         nickname: '用户',
    //         avatar: 'https://img2.baidu.com/it/u=1581320883,910100018&fm=253&app=53&size=w500&n=0&g=0n&f=jpeg?sec=1686045994&t=9135844131fa04a7ad00686d88c76752',
    //         message: '我现在有些头疼帮我找些药吧',
    //         type: 'text',
             // 每隔5分钟记录一次时间
    //     },
    //     {
    //         msgId: '2022',
    //         nickname: '泡椒风爪',
    //         avatar: '/icon/phrambot_click.png',
    //         message: '好的，正在为您搜索',
    //         type: 'text'
    //     },
    //     {
    //         msgId: '2022',
    //         nickname: '泡椒风爪',
    //         avatar: '/icon/phrambot_click.png',
    //         message: '头痛时可以考虑以下药物，但请务必根据自身情况（如过敏史、其他疾病、是否怀孕等）或遵医嘱使用',
    //         type: 'text',
    //     },

    //     {
    //         msgId: '2022',
    //         nickname: '泡椒风爪',
    //         avatar: '/icon/phrambot_click.png',
    //         message: '根据您的家庭药箱为您推荐​​对乙酰氨基酚（扑热息痛）​​：适用于轻度到中度头痛，胃肠道刺激较小，但需注意每日剂量不超过4克（过量可能伤肝）布洛芬​​：适合炎症或紧张性头痛，可能有胃肠道刺激，避免空腹服用。',
    //         type: 'text'
    //     }
    // ],

    chatMode: "bot", // bot 表示使用agent，model 表示使用大模型
    showBotAvatar: true, // 是否在对话框左侧显示头像
    // envShareConfig: {
    //   // 不使用环境共享，请删除此配置或配置EnvShareConfig:null
    //   // 资源方 AppID
    //   resourceAppid: "wx7ac1bfecc7bf5f4f",
    //   // 资源方环境 ID
    //   resourceEnv: "chriscc-demo-7ghlpjf846d46d2d",
    // },
    agentConfig: {
      botId: "bot-eb8befbc", // agent id,
      allowWebSearch: false, // 允许客户端选择启用联网搜索
      allowUploadFile: false, // 允许上传文件
      allowPullRefresh: false, // 允许下拉刷新
      allowUploadImage: false, // 允许上传图片
      showToolCallDetail: true, // 展示 toolCall 细节
      allowMultiConversation: false,
      allowVoice: true
    },
    modelConfig: {
      modelProvider: "deepseek", // 大模型服务厂商
      quickResponseModel: "deepseek-v3", // 快速响应模型 （混元 turbo, gpt4 turbo版，deepseek v3等）
      logo: "", // model 头像
      welcomeMsg: "欢迎语", // model 欢迎语
    },
},


onLoad() {
    this.scrollToBottom();
},
// 输入监听
inputClick(e) {
    this.setData({
        content: e.detail.value
    })
},
// 发送监听
sendClick() {
    var that = this;
    var list = this.data.chatList;
    // 获取当前时间
    var date = new Date();
    var month = date.getMonth() + 1;
    var day = date.getDate();
    var hour = date.getHours();
    var minu = date.getMinutes();
    var now1 = month < 10 ? '0' + month : month;
    var now2 = day < 10 ? '0' + day : day;
    // 组装数据
    var msg = {
        msgId: this.data.login.id,
        nickname: this.data.login.user,
        avatar: this.data.login.avatar,
        message: this.data.content,
        type: 'text',
        date: now1 + '-' + now2 + ' ' + hour + ':' + minu
    }
    this.setData({
        chatList: list.concat(msg)
    }, () => {
        that.scrollToBottom();
        that.setData({
            content: ''
        })
    })
},
// 滑动到最底部
scrollToBottom() {
    setTimeout(() => {
        wx.pageScrollTo({
            scrollTop: 200000,
            duration: 3
        });
    }, 600)
},
  onShow() {
  // 双重安全校验
  if (typeof this.getTabBar === 'function' && this.getTabBar()) {
    this.getTabBar().setData({
      selected: 2 // 与组件data中的list索引对应
    });
  }
}
})