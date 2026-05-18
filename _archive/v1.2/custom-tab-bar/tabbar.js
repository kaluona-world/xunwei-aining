Component({
  /**
   * 组件的属性列表
   */
  properties: {
  },

  /**
   * 组件的初始数据
   */
  data: {
    tabBar: [
      {
        "pagePath": "../../pages/index/index",
        "text": "首页",
        "iconPath": "https://mmbiz.qpic.cn/sz_mmbiz_png/YNSX2GFRzj8BjiboTxluvUNSszhMK9BX2O3CGAvQzMfj9uulFicm7iboet1dDHuoAOgQOT6FNvTpqeq3niaZHTapQQ/640?wx_fmt=png&amp;from=appmsg" // 因为子页面点击图标的不需要变化，因为直接跳转到首页了
      },
      {
        "pagePath": "../../pages/adress/mymap",
        "text": "地图",
         "iconPath": "https://mmbiz.qpic.cn/sz_mmbiz_png/YNSX2GFRzj8BjiboTxluvUNSszhMK9BX2nqWRN1x5Z5nO8c8llNUunJYJbbfQTsYrpnt5P31LpO3NZ7VYvMeTOg/640?wx_fmt=png&amp;from=appmsg"
      }
    ]
  },

  /**
   * 组件的方法列表
   */
  methods: {
    navigateDetail: function (e) {
      wx.reLaunch({ // 关闭所有打开过的页面，跳转到相对于的页面
        url: e.currentTarget.dataset.url  // 获取tabbar.wxml中data-url传递的参数
      })
    }
  }
})

