// Keep the permanent art gift out of the redeemable balances.
const progress = {
  countsKey: 'christmas-for-molly-26-v2',
  flagsKey: 'molly-gift-reveals-v2',
  get(key,warning) {
    try {return JSON.parse(localStorage.getItem(key))}
    catch(e){if(!(e instanceof SyntaxError))warning.hidden=false;return null}
  },
  put(key,values,warning){
    try {localStorage.setItem(key,JSON.stringify(values))}
    catch{warning.hidden=false}
  },
  counts(vouchers,warning){
    const current=this.get(this.countsKey,warning);
    const a=current??this.get('christmas-for-molly-26-v1',warning);
    const result=vouchers.filter(v=>v.kind!=='art-gift').map((v,i)=>{
      const n=Array.isArray(a)?a[i]:null;
      return Number.isInteger(n)&&n>=0&&n<=v.qty?n:v.qty;
    });
    if(current===null)this.put(this.countsKey,result,warning);
    return result;
  },
  flags(vouchers,counts,warning){
    const current=this.get(this.flagsKey,warning);
    const a=current??this.get('molly-gift-reveals-v1',warning);
    const result=vouchers.map((v,i)=>{
      if(v.kind==='art-gift')return Array.isArray(current)&&current[i]===true;
      return Array.isArray(a)&&typeof a[i]==='boolean'?a[i]:counts[i]<v.qty;
    });
    if(current===null)this.put(this.flagsKey,result,warning);
    return result;
  },
  summary(vouchers,counts){
    const remaining=counts.reduce((sum,n)=>sum+n,0);
    const total=vouchers.reduce((sum,v)=>sum+(v.qty??0),0);
    return remaining?remaining+' of '+total+' coupons left':'All dates used. Your gift is still here.';
  }
};
if(typeof module!=='undefined')module.exports=progress;
