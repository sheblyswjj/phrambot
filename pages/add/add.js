// JS
Page({
  data: {
    activeType: 'default',
    icons: [
      { type: 'custom', icon: 'circle', label: '自定义' },
      { type: 'default', icon: 'success', label: '默认' },
      { type: 'pill', icon: 'waiting', label: '药丸' },
      { type: 'tablet', icon: 'info', label: '药片' },
      { type: 'granule', icon: 'download', label: '冲剂' },
      { type: 'oral', icon: 'waiting', label: '口服液' }
    ]
  },

  selectIcon(e) {
    this.setData({
      activeType: e.currentTarget.dataset.type
    })
  },

  bindBoxChange(e) {
    console.log('药箱选择:', e.detail.value)
  },

  bindCategoryChange(e) {
    console.log('归类选择:', e.detail.value)
  },

  bindDateChange(e) {
    console.log('日期选择:', e.detail.value)
  }
})