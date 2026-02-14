function calcularAreaRetangulo(l,i){
    if(typeof l !=="number" ||typeof i !=="number"){
       throw new Error("calcularAreaRetangulo aceita dois parãmetros do tipo number");
       return null
    }
    return (l * i)

}
function calcularAreaTriangulo(b,a){
if(typeof b !=="number" ||typeof a !=="number"){
       throw new Error("calcularAreaTriãngulo só aceita dois parãmetros do tipo number");
       return null
    }
    return (b * a) / 2
}
function calcularAreaCirculo(r){
if(typeof r !=="number"){
       throw new Error("calcularAreaCirculo só aceita um parâmetro do tipo number");
       return null
    }
    return (r**2) * Math.PI
}
