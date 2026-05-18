// pages/adress/mymap.js
Page({
  /**
   * 页面的初始数据
   */
  data: {
    markers:[
      {
        id:8,
        longitude:102.44961,
        latitude:24.892845,
        title:"云化秘制烧烤 推荐：玫瑰花酒、秘制鸡翅",
        iconPath:"../../image/烧烤.png",
        width:35,
        height:35
      },
      {
        id:9,
        longitude:102.453225,
        latitude:24.920576,
        title:"宁湖小猪脚烧烤",
        iconPath:"../../image/烧烤.png",
        width:35,
        height:35
      },
      {
        id:10,
        longitude:102.453258,
        latitude:24.919491,
        title:"牧兰盛昭通小肉串烧烤 推荐：油涮牛肉",
        iconPath:"../../image/烧烤.png",
        width:35,
        height:35
      },
      {
        id:11,
        longitude:102.492901,
        latitude: 24.932214,
        title:"洋芋烧烤店 推荐：炸洋芋、杂锅菜",
        iconPath:"../../image/烧烤.png",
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