export default {
  devIndicators:false,
  experimental:{cpus:3},
  async redirects(){
    return [{source:'/index.html',destination:'/',permanent:true},
      {source:'/:name.html',destination:'/:name',permanent:true}]
  }
}
