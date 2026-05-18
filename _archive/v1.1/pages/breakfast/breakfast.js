// pages/adress/mymap.js
var app = getApp();

//导航用
let falseData = require('falseData')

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
        title:"昆钢肠旺米线（大屯店）推荐：小碗肠旺米线、小碗香酥面条加甜白酒",
        iconPath:"../../image/早餐.png",
        width:35,
        height:35
      },{
        id:2,
        longitude:102.46920,
        latitude:24.916762,
        title:"吉祥米线 推荐：小碗焖肉米线加豆干",
        iconPath:"../../image/早餐.png",
        width:35,
        height:35
      },
      {
        id:3,
        longitude:102.469584,
        latitude:24.916568,
        title:"萝卜头小锅臭豆腐米线",
        iconPath:"../../image/早餐.png",
        width:35,
        height:35
      },
      {
        id:4,
        longitude:102.452020,
        latitude:24.918597,
        title:"大骨小吃 推荐：大碗牛肉卤面",
        iconPath:"../../image/早餐.png",
        width:35,
        height:35
      },
      {
        id:5,
        longitude:102.499996,
        latitude:24.925236,
        title:"安宁丹红煮品店 推荐：大碗面条",
        iconPath:"../../image/早餐.png",
        width:35,
        height:35
      },
      {
        id:6,
        longitude:102.436877,
        latitude:24.896806,
        title:"虔诚猪脚米线  推荐：大碗米线加冒",
        iconPath:"../../image/早餐.png",
        width:35,
        height:35
      },
      {
        id:7,
        longitude:102.475013,
        latitude:24.920442,
        title:"八街土鸡米线",
        iconPath:"../../image/早餐.png",
        width:35,
        height:35
      },
      {
        id:34,
        longitude:102.720833,
        latitude:25.0473,
        Title:"丁记面馆：卤面",
        iconPath:"../../image/早餐.png",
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
},


//导航！！勿动




//不动
})
}
})
