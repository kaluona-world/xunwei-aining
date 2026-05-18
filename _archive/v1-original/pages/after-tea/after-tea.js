// pages/adress/mymap.js
Page({
  /**
   * 页面的初始数据
   */
  data: {
    markers:[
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
        title:"康大妈泡萝卜  推荐：泡小萝卜、泡黄瓜",
        iconPath:"../../image/萝卜.png",
        width:35,
        height:35
      },
      {
        id:19,
        longitude:102.464233,
        latitude:24.911816,
        title:"胡辣子鸡脚  推荐：藕、洋芋",
        iconPath:"../../image/鸡爪.png",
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