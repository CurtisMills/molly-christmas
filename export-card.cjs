const fs=require('node:fs');
const {join}=require('node:path');
const {execFileSync}=require('node:child_process');
const {fundingCard}=require('./public/funding.js');
const dir=join(__dirname,'card');
fs.mkdirSync(dir,{recursive:true});
const file=join(__dirname,'public','proof.svg');
const svg=fundingCard().replace('width="700" height="1050"','width="4in" height="6in"');
fs.writeFileSync(file,svg,{flag:'wx'});
try {
  for (const type of ['pdf','png']){
    const opts=type==='png'?['-w','1600']:[];
    execFileSync('inkscape',[file,...opts,'-o',join(dir,'Molly-Wild-Industries.'+type)],{stdio:'inherit'});
  }
}finally{fs.unlinkSync(file)}
