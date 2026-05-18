// pages/adress/mymap.js
Page({
  /**
   * 页面的初始数据
   */
  data: {
    markers:[
      {
        id:14,
        longitude:102.468276,
        latitude:24.914808,
        title:"云南人家",
        iconPath:"../../image/正餐.png",
        width:35,
        height:35
      },
      {
        id:15,
        longitude:102.479313,
        latitude:24.938666,
        title:"螳川印象  推荐：木浆子牛肉",
        iconPath:"../../image/正餐.png",
        width:35,
        height:35
      },
      {
        id:16,
        longitude:102.43214,
        latitude:24.877175,
        title:"陶巴园毛驴馆  推荐：洋芋、豆腐、小炒、红烧、凉片",
        iconPath:"../../image/正餐.png",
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