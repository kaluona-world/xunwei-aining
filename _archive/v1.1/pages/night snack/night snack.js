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
        iconPath:"../../image/宵夜.png",
        width:35,
        height:35
      },
      {
        id:9,
        longitude:102.453225,
        latitude:24.920576,
        title:"宁湖小猪脚烧烤",
        iconPath:"../../image/宵夜.png",
        width:35,
        height:35
      },
      {
        id:10,
        longitude:102.453258,
        latitude:24.919491,
        title:"牧兰盛昭通小肉串烧烤 推荐：油涮牛肉",
        iconPath:"../../image/宵夜.png",
        width:35,
        height:35
      },
      {
        id:11,
        longitude:102.492901,
        latitude: 24.932214,
        title:"洋芋烧烤店 推荐：炸洋芋、杂锅菜",
        iconPath:"../../image/宵夜.png",
        width:35,
        height:35
      },
      {
        id:26,
        longitude:100.306779,
        latitude:25.229844,
        title:"明媚涮饵丝：涮饵丝 ",
        iconPath:"../../image/宵夜.png",
        width:35,
        height:35 
      },
      {
        id:30,
        longitude:102.68553,
        latitude:25.05224,
        title:"铁路烧烤：烤虾、牛肉丁",
        iconPath:"../../image/宵夜.png",
        width:35,
        height:35
      },
      {
        id:36,
        longitude:102.683245,
        latitude:25.031183,
        title:"同心烧烤",
        iconPath:"../../image/宵夜.png",
        width:35,
        height:35
      },
      {
        id:38,
        longitude:100.309615,
        latitude:25.223887,
        title:"范记麻辣人家：涮菜、麻辣烫",
        iconPath:"../../image/宵夜.png",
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