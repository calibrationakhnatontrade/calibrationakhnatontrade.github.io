const T=new Map();onmessage=e=>{const[k,id,ms]=e.data;if(k)T.set(id,setTimeout(()=>{T.delete(id);postMessage(id)},ms));else{clearTimeout(T.get(id));T.delete(id)}};
