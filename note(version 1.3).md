event GET api/event/{id}         
{
  "eventId": "string"                 // 事件id
  "nameEvent": "string",         // 事件名称
  "namePublisher": "string",     // 发布者昵称
  "linkPublisher": "string",     // 发布者主页链接
  "publishIp": "string",                // 发布者 IP
  "content": "string",           // 事件内容
  "linkEvent": "string",         // 事件链接
  "commentsCount": "string",     // 评论数量
  "likeCount": "string",         // 点赞数量
  "shareCount": "string",        // 转发数量
  "commentIdList": ["string"],          // 评论 ID 列表
  "time1": "string",             // 首次出现
  "time2": "string",             // 广泛传播
  "time3": "string",             // 传播高峰
  "time4": "string"              // 当前状态
}

comment GET api/comment/{id}
{
  "commentId": "string"         // 评论id
  "name": "string",      // 评论者昵称
  "time": "string",      // 评论时间
  "content": "string",   // 评论内容
  "link": "string",      // 个人主页链接
  "ReaderIp": "string",        // IP 地址
  "likes": "string"      // 点赞数量
}

wordcloud GET api/wordcloud/{id}
{
  "eventId": "string"            // 事件id
  "wordCloud": "png",       // 词云图
  "introduction": "string"  // 图表讲解
}

hotspot GET api/hotspot/{id}
{
  "eventId": "string"            // 事件id
  "timeLine": "png",    // 时间发展趋势图
  "time1": "string",    // 首次出现
  "time2": "string",    // 广泛传播
  "time3": "string",    // 传播高峰
  "time4": "string"     // 当前状态
}

userProfile GET api/userProfile/{id}
{
  "eventId": "string"            // 事件id
  "top_region_1": "string"
  "top_region_2": "string"
  "top_region_3": "string"
  "top_region_4": "string"
  "top_region_5": "string"
  "male": "string",     // 男性用户数量
  "female": "string"    // 女性用户数量
}

