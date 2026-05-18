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
        iconPath:"../../image/小吃.png",
        width:35,
        height:35
      },
      {
        id:18,
        longitude:102.4889,
        latitude:24.925548,
        title:"康大妈泡萝卜  推荐：泡小萝卜、泡黄瓜",
        iconPath:"../../image/小吃.png",
        width:35,
        height:35
      },
      {
        id:19,
        longitude:102.464233,
        latitude:24.911816,
        title:"胡辣子鸡脚  推荐：藕、洋芋",
        iconPath:"../../image/小吃.png",
        width:35,
        height:35
      },
    ],
    //自定义标记点数组
//纬度
  latitude:'',
  //经度
  longitude:'',
},
onLoad: function() { 
var that = this; 
//  获取当前定位的经纬度信息
wx.showLoading({
title:"定位中",
mask:true
}),
wx.getLocation({
type: 'gcj02',
altitude:true,//高精度定位
//定位成功，更新定位结果
success: function (res) {
 var latitudee = res.latitude
 var longitudee = res.longitude
 that.setData({
   longitude:parseFloat(longitudee),
   latitude: parseFloat(latitudee),
 })
},
//定位失败回调
fail:function(){
 wx.showToast({
   title:"定位失败",
   icon:"none"
 })
},
complete:function(){
 //隐藏定位中信息进度
 wx.hideLoading()
}
})
}
})