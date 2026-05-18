// pages/adress/mymap.js
Page({
  /**
   * 页面的初始数据
   */
  data: {
    markers:[
      {
        id:1,
        longitude:102.46961,
        latitude:24.91647,
        title:"昆钢肠旺米线（大屯店）",
        iconPath:"../../image/米线.png",
        width:35,
        height:35
      },{
        id:2,
        longitude:102.46920,
        latitude:24.916762,
        title:"吉祥米线",
        iconPath:"../../image/米线.png",
        width:35,
        height:35
      },
      {
        id:3,
        longitude:102.469584,
        latitude:24.916568,
        title:"萝卜头小锅臭豆腐米线",
        iconPath:"../../image/米线.png",
        width:35,
        height:35
      },
      {
        id:4,
        longitude:102.452020,
        latitude:24.918597,
        title:"大骨小吃 ",
        iconPath:"../../image/米线.png",
        width:35,
        height:35
      },
      {
        id:5,
        longitude:102.499996,
        latitude:24.925236,
        title:"安宁丹红煮品店 ",
        iconPath:"../../image/米线.png",
        width:35,
        height:35
      },
      {
        id:6,
        longitude:102.436877,
        latitude:24.896806,
        title:"虔诚猪脚米线 ",
        iconPath:"../../image/米线.png",
        width:35,
        height:35
      },
      {
        id:7,
        longitude:102.475013,
        latitude:24.920442,
        title:"八街土鸡米线 ",
        iconPath:"../../image/米线.png",
        width:35,
        height:35
      },
      {
        id:8,
        longitude:102.44961,
        latitude:24.892845,
        title:"云化秘制烧烤 ",
        iconPath:"../../image/小吃.png",
        width:35,
        height:35
      },
      {
        id:9,
        longitude:102.453225,
        latitude:24.920576,
        title:"宁湖小猪脚烧烤 ",
        iconPath:"../../image/小吃.png",
        width:35,
        height:35
      },
      {
        id:10,
        longitude:102.453258,
        latitude:24.919491,
        title:"牧兰盛昭通小肉串烧烤 ",
        iconPath:"../../image/烧烤.png",
        width:35,
        height:35
      },
      {
        id:11,
        longitude:102.492901,
        latitude: 24.932214,
        title:"洋芋烧烤店 ",
        iconPath:"../../image/烧烤.png",
        width:35,
        height:35
      },
      {
        id:14,
        longitude:102.468276,
        latitude:24.914808,
        title:"云南人家 ",
        iconPath:"../../image/正餐.png",
        width:35,
        height:35
      },
      {
        id:15,
        longitude:102.479313,
        latitude:24.938666,
        title:"螳川印象 ",
        iconPath:"../../image/正餐.png",
        width:35,
        height:35
      },
      {
        id:16,
        longitude:102.43214,
        latitude:24.877175,
        title:"陶巴园毛驴馆 ",
        iconPath:"../../image/正餐.png",
        width:35,
        height:35
      },
      {
        id:17,
        longitude:102.474700,
        latitude:24.919990,
        title:"八街双双卷粉 ",
        iconPath:"../../image/卷粉.png",
        width:35,
        height:35
      },
      {
        id:18,
        longitude:102.4889,
        latitude:24.925548,
        title:"康大妈泡萝卜 ",
        iconPath:"../../image/萝卜.png",
        width:35,
        height:35
      },
      {
        id:18,
        longitude:102.464233,
        latitude:24.911816,
        title:"胡辣子鸡脚 ",
        iconPath:"../../image/鸡脚.png",
        width:35,
        height:35
      },
    ]


  },
  
  // 点击标记点，实现页面跳转
markertap:{function(e) {
  if(e.detail.markerId==1){
    wx.navigateTo({
      url: '../information/01.wxml',
    })
  }
}},

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {

  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady: function () {

  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow: function () {

  },

  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide: function () {

  },

  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload: function () {

  },

  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh: function () {

  },

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom: function () {

  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage: function () {

  }
})