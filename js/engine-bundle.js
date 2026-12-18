
function __vani_run_asr(Module){
var Module=typeof Module!="undefined"?Module:{};var ENVIRONMENT_IS_WEB=!!globalThis.window;var ENVIRONMENT_IS_WORKER=!!globalThis.WorkerGlobalScope;var ENVIRONMENT_IS_NODE=globalThis.process?.versions?.node&&globalThis.process?.type!="renderer";if(!Module["expectedDataFileDownloads"])Module["expectedDataFileDownloads"]=0;Module["expectedDataFileDownloads"]++;(()=>{var isPthread=typeof ENVIRONMENT_IS_PTHREAD!="undefined"&&ENVIRONMENT_IS_PTHREAD;var isWasmWorker=typeof ENVIRONMENT_IS_WASM_WORKER!="undefined"&&ENVIRONMENT_IS_WASM_WORKER;if(isPthread||isWasmWorker)return;var isNode=globalThis.process&&globalThis.process.versions&&globalThis.process.versions.node&&globalThis.process.type!="renderer";async function loadPackage(metadata){var PACKAGE_PATH="";if(typeof window==="object"){PACKAGE_PATH=window["encodeURIComponent"](window.location.pathname.substring(0,window.location.pathname.lastIndexOf("/"))+"/")}else if(typeof process==="undefined"&&typeof location!=="undefined"){PACKAGE_PATH=encodeURIComponent(location.pathname.substring(0,location.pathname.lastIndexOf("/"))+"/")}var PACKAGE_NAME="../../bin/sherpa-onnx-wasm-main-asr.data";var REMOTE_PACKAGE_BASE="sherpa-onnx-wasm-main-asr.data";var REMOTE_PACKAGE_NAME=Module["locateFile"]?Module["locateFile"](REMOTE_PACKAGE_BASE,""):REMOTE_PACKAGE_BASE;var REMOTE_PACKAGE_SIZE=metadata["remote_package_size"];async function fetchRemotePackage(packageName,packageSize){if(isNode){var contents=require("fs").readFileSync(packageName);return new Uint8Array(contents).buffer}if(!Module["dataFileDownloads"])Module["dataFileDownloads"]={};try{var response=await fetch(packageName)}catch(e){throw new Error(`Network Error: ${packageName}`,{e})}if(!response.ok){throw new Error(`${response.status}: ${response.url}`)}const chunks=[];const headers=response.headers;const total=Number(headers.get("Content-Length")||packageSize);let loaded=0;Module["setStatus"]&&Module["setStatus"]("Downloading data...");const reader=response.body.getReader();while(1){var{done,value}=await reader.read();if(done)break;chunks.push(value);loaded+=value.length;Module["dataFileDownloads"][packageName]={loaded,total};let totalLoaded=0;let totalSize=0;for(const download of Object.values(Module["dataFileDownloads"])){totalLoaded+=download.loaded;totalSize+=download.total}Module["setStatus"]&&Module["setStatus"](`Downloading data... (${totalLoaded}/${totalSize})`)}const packageData=new Uint8Array(chunks.map(c=>c.length).reduce((a,b)=>a+b,0));let offset=0;for(const chunk of chunks){packageData.set(chunk,offset);offset+=chunk.length}return packageData.buffer}var fetchPromise;var fetched=Module["getPreloadedPackage"]&&Module["getPreloadedPackage"](REMOTE_PACKAGE_NAME,REMOTE_PACKAGE_SIZE);if(!fetched){fetchPromise=fetchRemotePackage(REMOTE_PACKAGE_NAME,REMOTE_PACKAGE_SIZE)}async function runWithFS(Module){function assert(check,msg){if(!check)throw new Error(msg)}async function processPackageData(arrayBuffer){assert(arrayBuffer,"Loading data file failed.");assert(arrayBuffer.constructor.name===ArrayBuffer.name,"bad input to processPackageData "+arrayBuffer.constructor.name);var byteArray=new Uint8Array(arrayBuffer);for(var file of metadata["files"]){var name=file["filename"];var data=byteArray.subarray(file["start"],file["end"]);Module["FS_createDataFile"](name,null,data,true,true,true)}Module["removeRunDependency"]("datafile_../../bin/sherpa-onnx-wasm-main-asr.data")}Module["addRunDependency"]("datafile_../../bin/sherpa-onnx-wasm-main-asr.data");if(!Module["preloadResults"])Module["preloadResults"]={};Module["preloadResults"][PACKAGE_NAME]={fromCache:false};if(!fetched){fetched=await fetchPromise}await processPackageData(fetched)}if(Module["FS_createPath"]){runWithFS(Module)}else{if(!Module["preRun"])Module["preRun"]=[];Module["preRun"].push(runWithFS)}}loadPackage({files:[{filename:"/.gitignore",start:0,end:0},{filename:"/README.md",start:0,end:3033},{filename:"/decoder.onnx",start:3033,end:3044},{filename:"/encoder.onnx",start:3044,end:3055},{filename:"/joiner.onnx",start:3055,end:3066},{filename:"/tokens.txt",start:3066,end:3068}],remote_package_size:3068})})();var programArgs=[];var thisProgram="./this.program";var quit_=(status,toThrow)=>{throw toThrow};var _scriptName=globalThis.document?.currentScript?.src;if(typeof __filename!="undefined"){_scriptName=__filename}else if(ENVIRONMENT_IS_WORKER){_scriptName=self.location.href}var scriptDirectory="";function locateFile(path){if(Module["locateFile"]){return Module["locateFile"](path,scriptDirectory)}return scriptDirectory+path}var readAsync,readBinary;if(ENVIRONMENT_IS_NODE){var fs=require("node:fs");scriptDirectory=__dirname+"/";readBinary=filename=>{filename=isFileURI(filename)?new URL(filename):filename;var ret=fs.readFileSync(filename);return ret};readAsync=async(filename,binary=true)=>{filename=isFileURI(filename)?new URL(filename):filename;var ret=fs.readFileSync(filename,binary?undefined:"utf8");return ret};if(process.argv.length>1){thisProgram=process.argv[1].replace(/\\/g,"/")}programArgs=process.argv.slice(2);if(typeof module!="undefined"){module["exports"]=Module}quit_=(status,toThrow)=>{process.exitCode=status;throw toThrow}}else if(ENVIRONMENT_IS_WEB||ENVIRONMENT_IS_WORKER){try{scriptDirectory=new URL(".",_scriptName).href}catch{}{if(ENVIRONMENT_IS_WORKER){readBinary=url=>{var xhr=new XMLHttpRequest;xhr.open("GET",url,false);xhr.responseType="arraybuffer";xhr.send(null);return new Uint8Array(xhr.response)}}readAsync=async url=>{if(isFileURI(url)){return new Promise((resolve,reject)=>{var xhr=new XMLHttpRequest;xhr.open("GET",url,true);xhr.responseType="arraybuffer";xhr.onload=()=>{if(xhr.status==200||xhr.status==0&&xhr.response){resolve(xhr.response);return}reject(xhr.status)};xhr.onerror=reject;xhr.send(null)})}var response=await fetch(url,{credentials:"same-origin"});if(response.ok){return response.arrayBuffer()}throw new Error(response.status+" : "+response.url)}}}else{}var out=console.log.bind(console);var err=console.error.bind(console);var wasmBinary;var ABORT=false;var EXITSTATUS;var isFileURI=filename=>filename.startsWith("file://");class EmscriptenEH{}class EmscriptenSjLj extends EmscriptenEH{}var runtimeInitialized=false;function getMemoryBuffer(){return wasmMemory.buffer}function updateMemoryViews(){if(HEAP8?.buffer?.resizable)return;var b=getMemoryBuffer();HEAP8=new Int8Array(b);Module["HEAP16"]=HEAP16=new Int16Array(b);Module["HEAPU8"]=HEAPU8=new Uint8Array(b);Module["HEAP32"]=HEAP32=new Int32Array(b);Module["HEAPU32"]=HEAPU32=new Uint32Array(b);Module["HEAPF32"]=HEAPF32=new Float32Array(b);Module["HEAPF64"]=HEAPF64=new Float64Array(b);HEAP64=new BigInt64Array(b)}function preRun(){var preRun=Module["preRun"];if(preRun){if(typeof preRun=="function")preRun=[preRun];onPreRuns.push(...preRun)}callRuntimeCallbacks(onPreRuns)}function initRuntime(){runtimeInitialized=true;if(!Module["noFSInit"]&&!FS.initialized)FS.init();TTY.init();wasmExports["P"]();FS.ignorePermissions=false}function postRun(){var postRun=Module["postRun"];if(postRun){if(typeof postRun=="function")postRun=[postRun];onPostRuns.push(...postRun)}callRuntimeCallbacks(onPostRuns)}function abort(what){Module["onAbort"]?.(what);what=`Aborted(${what})`;err(what);ABORT=true;what+=". Build with -sASSERTIONS for more info.";var e=new WebAssembly.RuntimeError(what);throw e}var wasmBinaryFile;function findWasmBinary(){return locateFile("sherpa-onnx-wasm-main-asr.wasm")}function getBinarySync(file){if(readBinary){return readBinary(file)}throw"both async and sync fetching of the wasm failed"}async function getWasmBinary(binaryFile){if(!wasmBinary){try{var response=await readAsync(binaryFile);return new Uint8Array(response)}catch{}}return getBinarySync(binaryFile)}async function instantiateArrayBuffer(binaryFile,imports){try{var binary=await getWasmBinary(binaryFile);var instance=await WebAssembly.instantiate(binary,imports);return instance}catch(reason){err(`failed to asynchronously prepare wasm: ${reason}`);abort(reason)}}async function instantiateAsync(binary,binaryFile,imports){if(!binary&&!isFileURI(binaryFile)&&!ENVIRONMENT_IS_NODE){try{var response=fetch(binaryFile,{credentials:"same-origin"});var instantiationResult=await WebAssembly.instantiateStreaming(response,imports);return instantiationResult}catch(reason){err(`wasm streaming compile failed: ${reason}`);err("falling back to ArrayBuffer instantiation")}}return instantiateArrayBuffer(binaryFile,imports)}function getWasmImports(){var imports={a:wasmImports};return imports}async function createWasm(){function receiveInstance(instance){wasmExports=instance.exports;assignWasmExports(wasmExports);updateMemoryViews();return wasmExports}function receiveInstantiationResult(result){return receiveInstance(result["instance"])}var info=getWasmImports();var instantiateWasm=Module["instantiateWasm"];if(instantiateWasm){return new Promise(resolve=>{instantiateWasm(info,inst=>resolve(receiveInstance(inst)))})}wasmBinaryFile??=findWasmBinary();var result=await instantiateAsync(wasmBinary,wasmBinaryFile,info);var exports=receiveInstantiationResult(result);return exports}class ExitStatus{name="ExitStatus";constructor(status){this.message=`Program terminated with exit(${status})`;this.status=status}}var HEAP8;var callRuntimeCallbacks=callbacks=>{while(callbacks.length>0){callbacks.shift()(Module)}};var onPostRuns=[];var onPreRuns=[];var noExitRuntime=true;var stackRestore=val=>__emscripten_stack_restore(val);var stackSave=()=>_emscripten_stack_get_current();var HEAPU32;class ExceptionInfo{constructor(excPtr){this.excPtr=excPtr;this.ptr=excPtr-24}set_type(type){HEAPU32[this.ptr+4>>2]=type}get_type(){return HEAPU32[this.ptr+4>>2]}set_destructor(destructor){HEAPU32[this.ptr+8>>2]=destructor}get_destructor(){return HEAPU32[this.ptr+8>>2]}set_caught(caught){caught=caught?1:0;HEAP8[this.ptr+12]=caught}get_caught(){return HEAP8[this.ptr+12]!=0}set_rethrown(rethrown){rethrown=rethrown?1:0;HEAP8[this.ptr+13]=rethrown}get_rethrown(){return HEAP8[this.ptr+13]!=0}init(type,destructor){this.set_adjusted_ptr(0);this.set_type(type);this.set_destructor(destructor)}set_adjusted_ptr(adjustedPtr){HEAPU32[this.ptr+16>>2]=adjustedPtr}get_adjusted_ptr(){return HEAPU32[this.ptr+16>>2]}}var uncaughtExceptionCount=0;var __Unwind_RaiseException=ex=>{abort()};var ___cxa_throw=(ptr,type,destructor)=>{var info=new ExceptionInfo(ptr);info.init(type,destructor);uncaughtExceptionCount++;__Unwind_RaiseException(ptr)};var HEAP32;var syscallGetVarargI=()=>{var ret=HEAP32[+SYSCALLS.varargs>>2];SYSCALLS.varargs+=4;return ret};var syscallGetVarargP=syscallGetVarargI;var PATH={isAbs:path=>path.charAt(0)==="/",splitPath:filename=>{var splitPathRe=/^(\/?|)([\s\S]*?)((?:\.{1,2}|[^\/]+?|)(\.[^.\/]*|))(?:[\/]*)$/;return splitPathRe.exec(filename).slice(1)},normalizeArray:(parts,allowAboveRoot)=>{var up=0;for(var i=parts.length-1;i>=0;i--){var last=parts[i];if(last==="."){parts.splice(i,1)}else if(last===".."){parts.splice(i,1);up++}else if(up){parts.splice(i,1);up--}}if(allowAboveRoot){for(;up;up--){parts.unshift("..")}}return parts},normalize:path=>{var isAbsolute=PATH.isAbs(path),trailingSlash=path.slice(-1)==="/";path=PATH.normalizeArray(path.split("/").filter(p=>!!p),!isAbsolute).join("/");if(!path&&!isAbsolute){path="."}if(path&&trailingSlash){path+="/"}return(isAbsolute?"/":"")+path},dirname:path=>{var result=PATH.splitPath(path),root=result[0],dir=result[1];if(!root&&!dir){return"."}if(dir){dir=dir.slice(0,-1)}return root+dir},basename:path=>path&&path.match(/([^\/]+|\/)\/*$/)[1],join:(...paths)=>PATH.normalize(paths.join("/")),join2:(l,r)=>PATH.normalize(l+"/"+r)};var initRandomFill=()=>{if(ENVIRONMENT_IS_NODE){var nodeCrypto=require("node:crypto");return view=>(nodeCrypto.randomFillSync(view),0)}return view=>(crypto.getRandomValues(view),0)};var randomFill=view=>(randomFill=initRandomFill())(view);var PATH_FS={resolve:(...args)=>{var resolvedPath="",resolvedAbsolute=false;for(var i=args.length-1;i>=-1&&!resolvedAbsolute;i--){var path=i>=0?args[i]:FS.cwd();if(typeof path!="string"){throw new TypeError("Arguments to path.resolve must be strings")}else if(!path){return""}resolvedPath=path+"/"+resolvedPath;resolvedAbsolute=PATH.isAbs(path)}resolvedPath=PATH.normalizeArray(resolvedPath.split("/").filter(p=>!!p),!resolvedAbsolute).join("/");return(resolvedAbsolute?"/":"")+resolvedPath||"."},relative:(from,to)=>{from=PATH_FS.resolve(from).slice(1);to=PATH_FS.resolve(to).slice(1);function trim(arr){var start=0;for(;start<arr.length;start++){if(arr[start]!=="")break}var end=arr.length-1;for(;end>=0;end--){if(arr[end]!=="")break}if(start>end)return[];return arr.slice(start,end-start+1)}var fromParts=trim(from.split("/"));var toParts=trim(to.split("/"));var length=Math.min(fromParts.length,toParts.length);var samePartsLength=length;for(var i=0;i<length;i++){if(fromParts[i]!==toParts[i]){samePartsLength=i;break}}var outputParts=[];for(var i=samePartsLength;i<fromParts.length;i++){outputParts.push("..")}outputParts=outputParts.concat(toParts.slice(samePartsLength));return outputParts.join("/")}};var UTF8Decoder=globalThis.TextDecoder&&new TextDecoder;var findStringEnd=(heapOrArray,idx,maxBytesToRead,ignoreNul)=>{var maxIdx=idx+maxBytesToRead;if(ignoreNul)return maxIdx;while(heapOrArray[idx]&&!(idx>=maxIdx))++idx;return idx};var UTF8ArrayToString=(heapOrArray,idx=0,maxBytesToRead,ignoreNul)=>{var endPtr=findStringEnd(heapOrArray,idx,maxBytesToRead,ignoreNul);if(endPtr-idx>16&&heapOrArray.buffer&&UTF8Decoder){return UTF8Decoder.decode(heapOrArray.subarray(idx,endPtr))}var str="";while(idx<endPtr){var u0=heapOrArray[idx++];if(!(u0&128)){str+=String.fromCharCode(u0);continue}var u1=heapOrArray[idx++]&63;if((u0&224)==192){str+=String.fromCharCode((u0&31)<<6|u1);continue}var u2=heapOrArray[idx++]&63;if((u0&240)==224){u0=(u0&15)<<12|u1<<6|u2}else{u0=(u0&7)<<18|u1<<12|u2<<6|heapOrArray[idx++]&63}if(u0<65536){str+=String.fromCharCode(u0)}else{var ch=u0-65536;str+=String.fromCharCode(55296|ch>>10,56320|ch&1023)}}return str};var FS_stdin_getChar_buffer=[];var lengthBytesUTF8=str=>{var len=0;for(var i=0;i<str.length;++i){var c=str.charCodeAt(i);if(c<=127){len++}else if(c<=2047){len+=2}else if(c>=55296&&c<=57343){len+=4;++i}else{len+=3}}return len};var stringToUTF8Array=(str,heap,outIdx,maxBytesToWrite)=>{if(!(maxBytesToWrite>0))return 0;var startIdx=outIdx;var endIdx=outIdx+maxBytesToWrite-1;for(var i=0;i<str.length;++i){var u=str.codePointAt(i);if(u<=127){if(outIdx>=endIdx)break;heap[outIdx++]=u}else if(u<=2047){if(outIdx+1>=endIdx)break;heap[outIdx++]=192|u>>6;heap[outIdx++]=128|u&63}else if(u<=65535){if(outIdx+2>=endIdx)break;heap[outIdx++]=224|u>>12;heap[outIdx++]=128|u>>6&63;heap[outIdx++]=128|u&63}else{if(outIdx+3>=endIdx)break;heap[outIdx++]=240|u>>18;heap[outIdx++]=128|u>>12&63;heap[outIdx++]=128|u>>6&63;heap[outIdx++]=128|u&63;i++}}heap[outIdx]=0;return outIdx-startIdx};var intArrayFromString=(stringy,dontAddNull,length)=>{var len=length>0?length:lengthBytesUTF8(stringy)+1;var u8array=new Array(len);var numBytesWritten=stringToUTF8Array(stringy,u8array,0,u8array.length);if(dontAddNull)u8array.length=numBytesWritten;return u8array};var FS_stdin_getChar=()=>{if(!FS_stdin_getChar_buffer.length){var result=null;if(ENVIRONMENT_IS_NODE){var BUFSIZE=256;var buf=Buffer.alloc(BUFSIZE);var bytesRead=0;var fd=process.stdin.fd;try{bytesRead=fs.readSync(fd,buf,0,BUFSIZE)}catch(e){if(e.toString().includes("EOF"))bytesRead=0;else throw e}if(bytesRead>0){result=buf.slice(0,bytesRead).toString("utf-8")}}else if(globalThis.window?.prompt){result=window.prompt("Input: ");if(result!==null){result+="\n"}}else{}if(!result){return null}FS_stdin_getChar_buffer=intArrayFromString(result,true)}return FS_stdin_getChar_buffer.shift()};var TTY={ttys:[],init(){},shutdown(){},register(dev,ops){TTY.ttys[dev]={input:[],output:[],ops};FS.registerDevice(dev,TTY.stream_ops)},stream_ops:{open(stream){var tty=TTY.ttys[stream.node.rdev];if(!tty){throw new FS.ErrnoError(43)}stream.tty=tty;stream.seekable=false},close(stream){stream.tty.ops.fsync(stream.tty)},fsync(stream){stream.tty.ops.fsync(stream.tty)},read(stream,buffer,offset,length,pos){if(!stream.tty||!stream.tty.ops.get_char){throw new FS.ErrnoError(60)}var bytesRead=0;for(var i=0;i<length;i++){var result;try{result=stream.tty.ops.get_char(stream.tty)}catch(e){throw new FS.ErrnoError(29)}if(result===undefined&&!bytesRead){throw new FS.ErrnoError(6)}if(result===null||result===undefined)break;bytesRead++;buffer[offset+i]=result;if(result===10)break}if(bytesRead){stream.node.atime=Date.now()}return bytesRead},write(stream,buffer,offset,length,pos){if(!stream.tty||!stream.tty.ops.put_char){throw new FS.ErrnoError(60)}try{for(var i=0;i<length;i++){stream.tty.ops.put_char(stream.tty,buffer[offset+i])}}catch(e){throw new FS.ErrnoError(29)}if(length){stream.node.mtime=stream.node.ctime=Date.now()}return i}},default_tty_ops:{get_char(tty){return FS_stdin_getChar()},put_char(tty,val){if(val===null||val===10){out(UTF8ArrayToString(tty.output));tty.output=[]}else{if(val!=0)tty.output.push(val)}},fsync(tty){if(tty.output?.length>0){out(UTF8ArrayToString(tty.output));tty.output=[]}},ioctl_tcgets(tty){return{c_iflag:25856,c_oflag:5,c_cflag:191,c_lflag:35387,c_cc:[3,28,127,21,4,0,1,0,17,19,26,0,18,15,23,22,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]}},ioctl_tcsets(tty,optional_actions,data){return 0},ioctl_tiocgwinsz(tty){return[24,80]}},default_tty1_ops:{put_char(tty,val){if(val===null||val===10){err(UTF8ArrayToString(tty.output));tty.output=[]}else{if(val!=0)tty.output.push(val)}},fsync(tty){if(tty.output?.length>0){err(UTF8ArrayToString(tty.output));tty.output=[]}}}};var HEAPU8;var zeroMemory=(ptr,size)=>HEAPU8.fill(0,ptr,ptr+size);var alignMemory=(size,alignment)=>Math.ceil(size/alignment)*alignment;var mmapAlloc=size=>{size=alignMemory(size,65536);var ptr=_emscripten_builtin_memalign(65536,size);if(ptr)zeroMemory(ptr,size);return ptr};var MEMFS={ops_table:null,mount(mount){return MEMFS.createNode(null,"/",16895,0)},createNode(parent,name,mode,dev){if(FS.isBlkdev(mode)||FS.isFIFO(mode)){throw new FS.ErrnoError(63)}MEMFS.ops_table||={dir:{node:{getattr:MEMFS.node_ops.getattr,setattr:MEMFS.node_ops.setattr,lookup:MEMFS.node_ops.lookup,mknod:MEMFS.node_ops.mknod,rename:MEMFS.node_ops.rename,unlink:MEMFS.node_ops.unlink,rmdir:MEMFS.node_ops.rmdir,readdir:MEMFS.node_ops.readdir,symlink:MEMFS.node_ops.symlink},stream:{llseek:MEMFS.stream_ops.llseek}},file:{node:{getattr:MEMFS.node_ops.getattr,setattr:MEMFS.node_ops.setattr},stream:{llseek:MEMFS.stream_ops.llseek,read:MEMFS.stream_ops.read,write:MEMFS.stream_ops.write,mmap:MEMFS.stream_ops.mmap,msync:MEMFS.stream_ops.msync}},link:{node:{getattr:MEMFS.node_ops.getattr,setattr:MEMFS.node_ops.setattr,readlink:MEMFS.node_ops.readlink},stream:{}},chrdev:{node:{getattr:MEMFS.node_ops.getattr,setattr:MEMFS.node_ops.setattr},stream:FS.chrdev_stream_ops}};var node=FS.createNode(parent,name,mode,dev);if(FS.isDir(node.mode)){node.node_ops=MEMFS.ops_table.dir.node;node.stream_ops=MEMFS.ops_table.dir.stream;node.contents={}}else if(FS.isFile(node.mode)){node.node_ops=MEMFS.ops_table.file.node;node.stream_ops=MEMFS.ops_table.file.stream;node.usedBytes=0;node.contents=MEMFS.emptyFileContents??=new Uint8Array(0)}else if(FS.isLink(node.mode)){node.node_ops=MEMFS.ops_table.link.node;node.stream_ops=MEMFS.ops_table.link.stream}else if(FS.isChrdev(node.mode)){node.node_ops=MEMFS.ops_table.chrdev.node;node.stream_ops=MEMFS.ops_table.chrdev.stream}node.atime=node.mtime=node.ctime=Date.now();if(parent){parent.contents[name]=node;parent.atime=parent.mtime=parent.ctime=node.atime}return node},getFileDataAsTypedArray(node){return node.contents.subarray(0,node.usedBytes)},expandFileStorage(node,newCapacity){var prevCapacity=node.contents.length;if(prevCapacity>=newCapacity)return;var CAPACITY_DOUBLING_MAX=1024*1024;newCapacity=Math.max(newCapacity,prevCapacity*(prevCapacity<CAPACITY_DOUBLING_MAX?2:1.125)>>>0);if(prevCapacity)newCapacity=Math.max(newCapacity,256);var oldContents=MEMFS.getFileDataAsTypedArray(node);node.contents=new Uint8Array(newCapacity);node.contents.set(oldContents)},resizeFileStorage(node,newSize){if(node.usedBytes==newSize)return;var oldContents=node.contents;node.contents=new Uint8Array(newSize);node.contents.set(oldContents.subarray(0,Math.min(newSize,node.usedBytes)));node.usedBytes=newSize},node_ops:{getattr(node){var attr={};attr.dev=FS.isChrdev(node.mode)?node.id:1;attr.ino=node.id;attr.mode=node.mode;attr.nlink=1;attr.uid=0;attr.gid=0;attr.rdev=node.rdev;if(FS.isDir(node.mode)){attr.size=4096}else if(FS.isFile(node.mode)){attr.size=node.usedBytes}else if(FS.isLink(node.mode)){attr.size=node.link.length}else{attr.size=0}attr.atime=new Date(node.atime);attr.mtime=new Date(node.mtime);attr.ctime=new Date(node.ctime);attr.blksize=4096;attr.blocks=Math.ceil(attr.size/attr.blksize);return attr},setattr(node,attr){for(const key of["mode","atime","mtime","ctime"]){if(attr[key]!=null){node[key]=attr[key]}}if(attr.size!==undefined){MEMFS.resizeFileStorage(node,attr.size)}},lookup(parent,name){if(!MEMFS.doesNotExistError){MEMFS.doesNotExistError=new FS.ErrnoError(44);MEMFS.doesNotExistError.stack="<generic error, no stack>"}throw MEMFS.doesNotExistError},mknod(parent,name,mode,dev){return MEMFS.createNode(parent,name,mode,dev)},rename(old_node,new_dir,new_name){var new_node;try{new_node=FS.lookupNode(new_dir,new_name)}catch(e){}if(new_node){if(FS.isDir(old_node.mode)){for(var i in new_node.contents){throw new FS.ErrnoError(55)}}FS.hashRemoveNode(new_node)}delete old_node.parent.contents[old_node.name];new_dir.contents[new_name]=old_node;old_node.name=new_name;new_dir.ctime=new_dir.mtime=old_node.parent.ctime=old_node.parent.mtime=Date.now()},unlink(parent,name){delete parent.contents[name];parent.ctime=parent.mtime=Date.now()},rmdir(parent,name){var node=FS.lookupNode(parent,name);for(var i in node.contents){throw new FS.ErrnoError(55)}delete parent.contents[name];parent.ctime=parent.mtime=Date.now()},readdir(node){return[".","..",...Object.keys(node.contents)]},symlink(parent,newname,oldpath){var node=MEMFS.createNode(parent,newname,511|40960,0);node.link=oldpath;return node},readlink(node){if(!FS.isLink(node.mode)){throw new FS.ErrnoError(28)}return node.link}},stream_ops:{read(stream,buffer,offset,length,position){var contents=stream.node.contents;if(position>=stream.node.usedBytes)return 0;var size=Math.min(stream.node.usedBytes-position,length);buffer.set(contents.subarray(position,position+size),offset);return size},write(stream,buffer,offset,length,position,canOwn){if(buffer.buffer===HEAP8.buffer){canOwn=false}if(!length)return 0;var node=stream.node;node.mtime=node.ctime=Date.now();if(canOwn){node.contents=buffer.subarray(offset,offset+length);node.usedBytes=length}else if(!node.usedBytes&&!position){node.contents=buffer.slice(offset,offset+length);node.usedBytes=length}else{MEMFS.expandFileStorage(node,position+length);node.contents.set(buffer.subarray(offset,offset+length),position);node.usedBytes=Math.max(node.usedBytes,position+length)}return length},llseek(stream,offset,whence){var position=offset;if(whence===1){position+=stream.position}else if(whence===2){if(FS.isFile(stream.node.mode)){position+=stream.node.usedBytes}}if(position<0){throw new FS.ErrnoError(28)}return position},mmap(stream,length,position,prot,flags){if(!FS.isFile(stream.node.mode)){throw new FS.ErrnoError(43)}var ptr;var allocated;var contents=stream.node.contents;if(!(flags&2)&&contents.buffer===HEAP8.buffer){allocated=false;ptr=contents.byteOffset}else{allocated=true;ptr=mmapAlloc(length);if(!ptr){throw new FS.ErrnoError(48)}if(contents){if(position>0||position+length<contents.length){if(contents.subarray){contents=contents.subarray(position,position+length)}else{contents=Array.prototype.slice.call(contents,position,position+length)}}HEAP8.set(contents,ptr)}}return{ptr,allocated}},msync(stream,buffer,offset,length,mmapFlags){MEMFS.stream_ops.write(stream,buffer,0,length,offset,false);return 0}}};var FS_modeStringToFlags=str=>{if(typeof str!="string")return str;var flagModes={r:0,"r+":2,w:512|64|1,"w+":512|64|2,a:1024|64|1,"a+":1024|64|2};var flags=flagModes[str];if(typeof flags=="undefined"){throw new Error(`Unknown file open mode: ${str}`)}return flags};var FS_fileDataToTypedArray=data=>{if(typeof data=="string"){data=intArrayFromString(data,true)}if(!data.subarray){data=new Uint8Array(data)}return data};var FS_getMode=(canRead,canWrite)=>{var mode=0;if(canRead)mode|=292|73;if(canWrite)mode|=146;return mode};var asyncLoad=async url=>{var arrayBuffer=await readAsync(url);return new Uint8Array(arrayBuffer)};var FS_createDataFile=(...args)=>FS.createDataFile(...args);var getUniqueRunDependency=id=>id;var dependenciesPromise=null;var resolveRunDependencies=async()=>dependenciesPromise;var runDependencies=0;var dependenciesPromiseResolve=null;var removeRunDependency=id=>{runDependencies--;Module["monitorRunDependencies"]?.(runDependencies);if(!runDependencies){dependenciesPromiseResolve()}};var addRunDependency=id=>{if(!runDependencies){dependenciesPromise=new Promise(resolve=>dependenciesPromiseResolve=resolve)}runDependencies++;Module["monitorRunDependencies"]?.(runDependencies)};var preloadPlugins=[];var FS_handledByPreloadPlugin=async(byteArray,fullname)=>{if(typeof Browser!="undefined")Browser.init();for(var plugin of preloadPlugins){if(plugin["canHandle"](fullname)){return plugin["handle"](byteArray,fullname)}}return byteArray};var FS_preloadFile=async(parent,name,url,canRead,canWrite,dontCreateFile,canOwn,preFinish)=>{var fullname=name?PATH_FS.resolve(PATH.join2(parent,name)):parent;var dep=getUniqueRunDependency(`cp ${fullname}`);addRunDependency(dep);try{var byteArray=url;if(typeof url=="string"){byteArray=await asyncLoad(url)}byteArray=await FS_handledByPreloadPlugin(byteArray,fullname);preFinish?.();if(!dontCreateFile){FS_createDataFile(parent,name,byteArray,canRead,canWrite,canOwn)}}finally{removeRunDependency(dep)}};var FS_createPreloadedFile=(parent,name,url,canRead,canWrite,onload,onerror,dontCreateFile,canOwn,preFinish)=>{FS_preloadFile(parent,name,url,canRead,canWrite,dontCreateFile,canOwn,preFinish).then(onload).catch(onerror)};var FS={root:null,mounts:[],devices:{},streams:[],nextInode:1,nameTable:null,currentPath:"/",initialized:false,ignorePermissions:true,filesystems:null,syncFSRequests:0,ErrnoError:class{name="ErrnoError";constructor(errno){this.errno=errno}},FSStream:class{shared={};get object(){return this.node}set object(val){this.node=val}get isRead(){return(this.flags&2097155)!==1}get isWrite(){return(this.flags&2097155)!==0}get isAppend(){return this.flags&1024}get flags(){return this.shared.flags}set flags(val){this.shared.flags=val}get position(){return this.shared.position}set position(val){this.shared.position=val}},FSNode:class{node_ops={};stream_ops={};readMode=292|73;writeMode=146;mounted=null;constructor(parent,name,mode,rdev){if(!parent){parent=this}this.parent=parent;this.mount=parent.mount;this.id=FS.nextInode++;this.name=name;this.mode=mode;this.rdev=rdev;this.atime=this.mtime=this.ctime=Date.now()}get read(){return(this.mode&this.readMode)===this.readMode}set read(val){val?this.mode|=this.readMode:this.mode&=~this.readMode}get write(){return(this.mode&this.writeMode)===this.writeMode}set write(val){val?this.mode|=this.writeMode:this.mode&=~this.writeMode}get isFolder(){return FS.isDir(this.mode)}get isDevice(){return FS.isChrdev(this.mode)}addListener(cb,exclusive=false){var entry={cb,exclusive};var listeners=this.listeners??=new Set;listeners.add(entry);return{listeners,entry}}notifyListeners(flags){if(!this.listeners)return;var excl;for(var entry of this.listeners){if(entry.exclusive)(excl||=[]).push(entry);else entry.cb(flags)}if(excl){var i=(this.exclTurn||0)%excl.length;this.exclTurn=i+1;excl[i].cb(flags)}}},lookupPath(path,opts={}){if(!path){throw new FS.ErrnoError(44)}opts.follow_mount??=true;if(!PATH.isAbs(path)){path=FS.cwd()+"/"+path}linkloop:for(var nlinks=0;nlinks<40;nlinks++){var parts=path.split("/").filter(p=>!!p);var current=FS.root;var current_path="/";for(var i=0;i<parts.length;i++){var islast=i===parts.length-1;if(islast&&opts.parent){break}if(parts[i]==="."){continue}if(parts[i]===".."){current_path=PATH.dirname(current_path);if(FS.isRoot(current)){path=current_path+"/"+parts.slice(i+1).join("/");nlinks--;continue linkloop}else{current=current.parent}continue}current_path=PATH.join2(current_path,parts[i]);try{current=FS.lookupNode(current,parts[i])}catch(e){if(e?.errno===44&&islast&&opts.noent_okay){return{path:current_path}}throw e}if(FS.isMountpoint(current)&&(!islast||opts.follow_mount)){current=current.mounted.root}if(FS.isLink(current.mode)&&(!islast||opts.follow)){if(!current.node_ops.readlink){throw new FS.ErrnoError(52)}var link=current.node_ops.readlink(current);if(!PATH.isAbs(link)){link=PATH.dirname(current_path)+"/"+link}path=link+"/"+parts.slice(i+1).join("/");continue linkloop}}return{path:current_path,node:current}}throw new FS.ErrnoError(32)},getPath(node){var path;while(true){if(FS.isRoot(node)){var mount=node.mount.mountpoint;if(!path)return mount;return mount[mount.length-1]!=="/"?`${mount}/${path}`:mount+path}path=path?`${node.name}/${path}`:node.name;node=node.parent}},hashName(parentid,name){var hash=0;for(var i=0;i<name.length;i++){hash=(hash<<5)-hash+name.charCodeAt(i)|0}return(parentid+hash>>>0)%FS.nameTable.length},hashAddNode(node){var hash=FS.hashName(node.parent.id,node.name);node.name_next=FS.nameTable[hash];FS.nameTable[hash]=node},hashRemoveNode(node){var hash=FS.hashName(node.parent.id,node.name);if(FS.nameTable[hash]===node){FS.nameTable[hash]=node.name_next}else{var current=FS.nameTable[hash];while(current){if(current.name_next===node){current.name_next=node.name_next;break}current=current.name_next}}},lookupNode(parent,name){var errCode=FS.mayLookup(parent);if(errCode){throw new FS.ErrnoError(errCode)}var hash=FS.hashName(parent.id,name);for(var node=FS.nameTable[hash];node;node=node.name_next){var nodeName=node.name;if(node.parent.id===parent.id&&nodeName===name){return node}}return FS.lookup(parent,name)},createNode(parent,name,mode,rdev){var node=new FS.FSNode(parent,name,mode,rdev);FS.hashAddNode(node);return node},destroyNode(node){FS.hashRemoveNode(node)},isRoot(node){return node===node.parent},isMountpoint(node){return!!node.mounted},isFile(mode){return(mode&61440)===32768},isDir(mode){return(mode&61440)===16384},isLink(mode){return(mode&61440)===40960},isChrdev(mode){return(mode&61440)===8192},isBlkdev(mode){return(mode&61440)===24576},isFIFO(mode){return(mode&61440)===4096},isSocket(mode){return(mode&49152)===49152},flagsToPermissionString(flag){var perms=["r","w","rw"][flag&3];if(flag&512){perms+="w"}return perms},nodePermissions(node,perms){if(FS.ignorePermissions){return 0}if(perms.includes("r")&&!(node.mode&292)){return 2}if(perms.includes("w")&&!(node.mode&146)){return 2}if(perms.includes("x")&&!(node.mode&73)){return 2}return 0},mayLookup(dir){if(!FS.isDir(dir.mode))return 54;var errCode=FS.nodePermissions(dir,"x");if(errCode)return errCode;if(!dir.node_ops.lookup)return 2;return 0},mayCreate(dir,name){if(!FS.isDir(dir.mode)){return 54}try{var node=FS.lookupNode(dir,name);return 20}catch(e){}return FS.nodePermissions(dir,"wx")},mayDelete(dir,name,isdir){var node;try{node=FS.lookupNode(dir,name)}catch(e){return e.errno}var errCode=FS.nodePermissions(dir,"wx");if(errCode){return errCode}if(isdir){if(!FS.isDir(node.mode)){return 54}if(FS.isRoot(node)||FS.getPath(node)===FS.cwd()){return 10}}else if(FS.isDir(node.mode)){return 31}return 0},mayOpen(node,flags){if(!node){return 44}if(FS.isLink(node.mode)){return 32}var mode=FS.flagsToPermissionString(flags);if(FS.isDir(node.mode)){if(mode!=="r"||flags&(512|64)){return 31}}return FS.nodePermissions(node,mode)},checkOpExists(op,err){if(!op){throw new FS.ErrnoError(err)}return op},MAX_OPEN_FDS:4096,nextfd(){for(var fd=0;fd<=FS.MAX_OPEN_FDS;fd++){if(!FS.streams[fd]){return fd}}throw new FS.ErrnoError(33)},getStreamChecked(fd){var stream=FS.getStream(fd);if(!stream){throw new FS.ErrnoError(8)}return stream},getStream:fd=>FS.streams[fd],createStream(stream,fd=-1){stream=Object.assign(new FS.FSStream,stream);if(fd==-1){fd=FS.nextfd()}stream.fd=fd;FS.streams[fd]=stream;return stream},closeStream(fd){FS.streams[fd]=null},dupStream(origStream,fd=-1){var stream=FS.createStream(origStream,fd);stream.stream_ops?.dup?.(stream);return stream},doSetAttr(stream,node,attr){var setattr=stream?.stream_ops.setattr;var arg=setattr?stream:node;setattr??=node.node_ops.setattr;FS.checkOpExists(setattr,63);try{setattr(arg,attr)}catch(e){if(e instanceof RangeError){throw new FS.ErrnoError(22)}throw e}},chrdev_stream_ops:{open(stream){var device=FS.getDevice(stream.node.rdev);stream.stream_ops=device.stream_ops;stream.stream_ops.open?.(stream)},llseek(){throw new FS.ErrnoError(70)}},major:dev=>dev>>8,minor:dev=>dev&255,makedev:(ma,mi)=>ma<<8|mi,registerDevice(dev,ops){FS.devices[dev]={stream_ops:ops}},getDevice:dev=>FS.devices[dev],getMounts(mount){var mounts=[];var check=[mount];while(check.length){var m=check.pop();mounts.push(m);check.push(...m.mounts)}return mounts},syncfs(populate,callback){if(typeof populate=="function"){callback=populate;populate=false}FS.syncFSRequests++;if(FS.syncFSRequests>1){err(`warning: ${FS.syncFSRequests} FS.syncfs operations in flight at once, probably just doing extra work`)}var mounts=FS.getMounts(FS.root.mount);var completed=0;function doCallback(errCode){FS.syncFSRequests--;return callback(errCode)}function done(errCode){if(errCode){if(!done.errored){done.errored=true;return doCallback(errCode)}return}if(++completed>=mounts.length){doCallback(null)}}for(var mount of mounts){if(mount.type.syncfs){mount.type.syncfs(mount,populate,done)}else{done(null)}}},mount(type,opts,mountpoint){var root=mountpoint==="/";var pseudo=!mountpoint;var node;if(root&&FS.root){throw new FS.ErrnoError(10)}else if(!root&&!pseudo){var lookup=FS.lookupPath(mountpoint,{follow_mount:false});mountpoint=lookup.path;node=lookup.node;if(FS.isMountpoint(node)){throw new FS.ErrnoError(10)}if(!FS.isDir(node.mode)){throw new FS.ErrnoError(54)}}var mount={type,opts,mountpoint,mounts:[]};var mountRoot=type.mount(mount);mountRoot.mount=mount;mount.root=mountRoot;if(root){FS.root=mountRoot}else if(node){node.mounted=mount;if(node.mount){node.mount.mounts.push(mount)}}return mountRoot},unmount(mountpoint){var lookup=FS.lookupPath(mountpoint,{follow_mount:false});if(!FS.isMountpoint(lookup.node)){throw new FS.ErrnoError(28)}var node=lookup.node;var mount=node.mounted;var mounts=FS.getMounts(mount);for(var[hash,current]of Object.entries(FS.nameTable)){while(current){var next=current.name_next;if(mounts.includes(current.mount)){FS.destroyNode(current)}current=next}}node.mounted=null;var idx=node.mount.mounts.indexOf(mount);node.mount.mounts.splice(idx,1)},lookup(parent,name){return parent.node_ops.lookup(parent,name)},mknod(path,mode,dev){var lookup=FS.lookupPath(path,{parent:true});var parent=lookup.node;var name=PATH.basename(path);if(!name){throw new FS.ErrnoError(28)}if(name==="."||name===".."){throw new FS.ErrnoError(20)}var errCode=FS.mayCreate(parent,name);if(errCode){throw new FS.ErrnoError(errCode)}if(!parent.node_ops.mknod){throw new FS.ErrnoError(63)}return parent.node_ops.mknod(parent,name,mode,dev)},statfs(path){return FS.statfsNode(FS.lookupPath(path,{follow:true}).node)},statfsStream(stream){return FS.statfsNode(stream.node)},statfsNode(node){var rtn={bsize:4096,frsize:4096,blocks:1e6,bfree:5e5,bavail:5e5,files:FS.nextInode,ffree:FS.nextInode-1,fsid:42,flags:2,namelen:255};if(node.node_ops.statfs){Object.assign(rtn,node.node_ops.statfs(node.mount.opts.root))}return rtn},create(path,mode=438){mode&=4095;mode|=32768;return FS.mknod(path,mode,0)},mkdir(path,mode=511){mode&=511|512;mode|=16384;return FS.mknod(path,mode,0)},mkdirTree(path,mode){var dirs=path.split("/");var d="";for(var dir of dirs){if(!dir)continue;if(d||PATH.isAbs(path))d+="/";d+=dir;try{FS.mkdir(d,mode)}catch(e){if(e.errno!=20)throw e}}},mkdev(path,mode,dev){if(typeof dev=="undefined"){dev=mode;mode=438}mode|=8192;return FS.mknod(path,mode,dev)},symlink(oldpath,newpath){if(!PATH_FS.resolve(oldpath)){throw new FS.ErrnoError(44)}var lookup=FS.lookupPath(newpath,{parent:true});var parent=lookup.node;if(!parent){throw new FS.ErrnoError(44)}var newname=PATH.basename(newpath);var errCode=FS.mayCreate(parent,newname);if(errCode){throw new FS.ErrnoError(errCode)}if(!parent.node_ops.symlink){throw new FS.ErrnoError(63)}return parent.node_ops.symlink(parent,newname,oldpath)},link(oldpath,newpath,flags){var lookup=FS.lookupPath(newpath,{parent:true});var parent=lookup.node;if(!parent){throw new FS.ErrnoError(44)}var newname=PATH.basename(newpath);var errCode=FS.mayCreate(parent,newname);if(errCode){throw new FS.ErrnoError(errCode)}if(!parent.node_ops.link){throw new FS.ErrnoError(34)}return parent.node_ops.link(parent,newname,oldpath,flags)},rename(old_path,new_path){var old_dirname=PATH.dirname(old_path);var new_dirname=PATH.dirname(new_path);var old_name=PATH.basename(old_path);var new_name=PATH.basename(new_path);var lookup,old_dir,new_dir;lookup=FS.lookupPath(old_path,{parent:true});old_dir=lookup.node;lookup=FS.lookupPath(new_path,{parent:true});new_dir=lookup.node;if(!old_dir||!new_dir)throw new FS.ErrnoError(44);if(old_dir.mount!==new_dir.mount){throw new FS.ErrnoError(75)}var old_node=FS.lookupNode(old_dir,old_name);var relative=PATH_FS.relative(old_path,new_dirname);if(relative.charAt(0)!=="."){throw new FS.ErrnoError(28)}relative=PATH_FS.relative(new_path,old_dirname);if(relative.charAt(0)!=="."){throw new FS.ErrnoError(55)}var new_node;try{new_node=FS.lookupNode(new_dir,new_name)}catch(e){}if(old_node===new_node){return}var isdir=FS.isDir(old_node.mode);var errCode=FS.mayDelete(old_dir,old_name,isdir);if(errCode){throw new FS.ErrnoError(errCode)}errCode=new_node?FS.mayDelete(new_dir,new_name,isdir):FS.mayCreate(new_dir,new_name);if(errCode){throw new FS.ErrnoError(errCode)}if(!old_dir.node_ops.rename){throw new FS.ErrnoError(63)}if(FS.isMountpoint(old_node)||new_node&&FS.isMountpoint(new_node)){throw new FS.ErrnoError(10)}if(new_dir!==old_dir){errCode=FS.nodePermissions(old_dir,"w");if(errCode){throw new FS.ErrnoError(errCode)}}FS.hashRemoveNode(old_node);try{old_dir.node_ops.rename(old_node,new_dir,new_name);old_node.parent=new_dir}catch(e){throw e}finally{FS.hashAddNode(old_node)}},rmdir(path){var lookup=FS.lookupPath(path,{parent:true});var parent=lookup.node;var name=PATH.basename(path);var node=FS.lookupNode(parent,name);var errCode=FS.mayDelete(parent,name,true);if(errCode){throw new FS.ErrnoError(errCode)}if(!parent.node_ops.rmdir){throw new FS.ErrnoError(63)}if(FS.isMountpoint(node)){throw new FS.ErrnoError(10)}parent.node_ops.rmdir(parent,name);FS.destroyNode(node)},readdir(path){var lookup=FS.lookupPath(path,{follow:true});var node=lookup.node;var readdir=FS.checkOpExists(node.node_ops.readdir,54);return readdir(node)},unlink(path){var lookup=FS.lookupPath(path,{parent:true});var parent=lookup.node;if(!parent){throw new FS.ErrnoError(44)}var name=PATH.basename(path);var node=FS.lookupNode(parent,name);var errCode=FS.mayDelete(parent,name,false);if(errCode){throw new FS.ErrnoError(errCode)}if(!parent.node_ops.unlink){throw new FS.ErrnoError(63)}if(FS.isMountpoint(node)){throw new FS.ErrnoError(10)}parent.node_ops.unlink(parent,name);FS.destroyNode(node)},readlink(path){var lookup=FS.lookupPath(path);var link=lookup.node;if(!link){throw new FS.ErrnoError(44)}if(!link.node_ops.readlink){throw new FS.ErrnoError(28)}return link.node_ops.readlink(link)},stat(path,dontFollow){var lookup=FS.lookupPath(path,{follow:!dontFollow});var node=lookup.node;var getattr=FS.checkOpExists(node.node_ops.getattr,63);return getattr(node)},fstat(fd){var stream=FS.getStreamChecked(fd);var node=stream.node;var getattr=stream.stream_ops.getattr;var arg=getattr?stream:node;getattr??=node.node_ops.getattr;FS.checkOpExists(getattr,63);return getattr(arg)},lstat(path){return FS.stat(path,true)},doChmod(stream,node,mode,dontFollow){FS.doSetAttr(stream,node,{mode:mode&4095|node.mode&~4095,ctime:Date.now(),dontFollow})},chmod(path,mode,dontFollow){var node;if(typeof path=="string"){var lookup=FS.lookupPath(path,{follow:!dontFollow});node=lookup.node}else{node=path}FS.doChmod(null,node,mode,dontFollow)},lchmod(path,mode){FS.chmod(path,mode,true)},fchmod(fd,mode){var stream=FS.getStreamChecked(fd);FS.doChmod(stream,stream.node,mode,false)},doChown(stream,node,dontFollow){FS.doSetAttr(stream,node,{timestamp:Date.now(),dontFollow})},chown(path,uid,gid,dontFollow){var node;if(typeof path=="string"){var lookup=FS.lookupPath(path,{follow:!dontFollow});node=lookup.node}else{node=path}FS.doChown(null,node,dontFollow)},lchown(path,uid,gid){FS.chown(path,uid,gid,true)},fchown(fd,uid,gid){var stream=FS.getStreamChecked(fd);FS.doChown(stream,stream.node,false)},doTruncate(stream,node,len){if(FS.isDir(node.mode)){throw new FS.ErrnoError(31)}if(!FS.isFile(node.mode)){throw new FS.ErrnoError(28)}var errCode=FS.nodePermissions(node,"w");if(errCode){throw new FS.ErrnoError(errCode)}FS.doSetAttr(stream,node,{size:len,timestamp:Date.now()})},truncate(path,len){if(len<0){throw new FS.ErrnoError(28)}var node;if(typeof path=="string"){var lookup=FS.lookupPath(path,{follow:true});node=lookup.node}else{node=path}FS.doTruncate(null,node,len)},ftruncate(fd,len){var stream=FS.getStreamChecked(fd);if(len<0||(stream.flags&2097155)===0){throw new FS.ErrnoError(28)}FS.doTruncate(stream,stream.node,len)},utime(path,atime,mtime,dontFollow){var lookup=FS.lookupPath(path,{follow:!dontFollow});FS.doSetAttr(null,lookup.node,{atime,mtime,dontFollow})},open(path,flags,mode=438){if(path===""){throw new FS.ErrnoError(44)}flags=FS_modeStringToFlags(flags);if(flags&64){mode=mode&4095|32768}else{mode=0}var node;var isDirPath;if(typeof path=="object"){node=path}else{isDirPath=path.endsWith("/");var lookup=FS.lookupPath(path,{follow:!(flags&131072),noent_okay:true});node=lookup.node;path=lookup.path}var created=false;if(flags&64){if(node){if(flags&128){throw new FS.ErrnoError(20)}}else if(isDirPath){throw new FS.ErrnoError(31)}else{node=FS.mknod(path,mode|511,0);created=true}}if(!node){throw new FS.ErrnoError(44)}if(FS.isChrdev(node.mode)){flags&=~512}if(flags&65536&&!FS.isDir(node.mode)){throw new FS.ErrnoError(54)}if(!created){var errCode=FS.mayOpen(node,flags);if(errCode){throw new FS.ErrnoError(errCode)}}if(flags&512&&!created){FS.truncate(node,0)}flags&=~(128|512|131072);var stream=FS.createStream({node,path:FS.getPath(node),flags,seekable:true,position:0,stream_ops:node.stream_ops,ungotten:[],error:false});if(stream.stream_ops.open){stream.stream_ops.open(stream)}if(created){FS.chmod(node,mode&511)}return stream},close(stream){if(FS.isClosed(stream)){throw new FS.ErrnoError(8)}if(stream.getdents)stream.getdents=null;stream.node?.notifyListeners(32);try{if(stream.stream_ops.close){stream.stream_ops.close(stream)}}catch(e){throw e}finally{FS.closeStream(stream.fd)}stream.fd=null},isClosed(stream){return stream.fd===null},llseek(stream,offset,whence){if(FS.isClosed(stream)){throw new FS.ErrnoError(8)}if(!stream.seekable||!stream.stream_ops.llseek){throw new FS.ErrnoError(70)}if(whence!=0&&whence!=1&&whence!=2){throw new FS.ErrnoError(28)}stream.position=stream.stream_ops.llseek(stream,offset,whence);stream.ungotten=[];return stream.position},read(stream,buffer,offset,length,position){if(length<0||position<0){throw new FS.ErrnoError(28)}if(FS.isClosed(stream)){throw new FS.ErrnoError(8)}if((stream.flags&2097155)===1){throw new FS.ErrnoError(8)}if(FS.isDir(stream.node.mode)){throw new FS.ErrnoError(31)}if(!stream.stream_ops.read){throw new FS.ErrnoError(28)}var seeking=typeof position!="undefined";if(!seeking){position=stream.position}else if(!stream.seekable){throw new FS.ErrnoError(70)}var bytesRead=stream.stream_ops.read(stream,buffer,offset,length,position);if(!seeking)stream.position+=bytesRead;return bytesRead},write(stream,buffer,offset,length,position,canOwn){if(length<0||position<0){throw new FS.ErrnoError(28)}if(FS.isClosed(stream)){throw new FS.ErrnoError(8)}if((stream.flags&2097155)===0){throw new FS.ErrnoError(8)}if(FS.isDir(stream.node.mode)){throw new FS.ErrnoError(31)}if(!stream.stream_ops.write){throw new FS.ErrnoError(28)}if(stream.seekable&&stream.flags&1024){FS.llseek(stream,0,2)}var seeking=typeof position!="undefined";if(!seeking){position=stream.position}else if(!stream.seekable){throw new FS.ErrnoError(70)}var bytesWritten=stream.stream_ops.write(stream,buffer,offset,length,position,canOwn);if(!seeking)stream.position+=bytesWritten;return bytesWritten},mmap(stream,length,position,prot,flags){if(prot&2&&!(flags&2)&&(stream.flags&2097155)!==2){throw new FS.ErrnoError(2)}if((stream.flags&2097155)===1){throw new FS.ErrnoError(2)}if(!stream.stream_ops.mmap){throw new FS.ErrnoError(43)}if(!length){throw new FS.ErrnoError(28)}return stream.stream_ops.mmap(stream,length,position,prot,flags)},msync(stream,buffer,offset,length,mmapFlags){if(!stream.stream_ops.msync){return 0}return stream.stream_ops.msync(stream,buffer,offset,length,mmapFlags)},ioctl(stream,cmd,arg){if(!stream.stream_ops.ioctl){throw new FS.ErrnoError(59)}return stream.stream_ops.ioctl(stream,cmd,arg)},readFile(path,opts={}){opts.flags=opts.flags??0;opts.encoding=opts.encoding??"binary";if(opts.encoding!=="utf8"&&opts.encoding!=="binary"){abort(`Invalid encoding type "${opts.encoding}"`)}var stream=FS.open(path,opts.flags);var stat=FS.stat(path);var length=stat.size;var buf=new Uint8Array(length);FS.read(stream,buf,0,length,0);if(opts.encoding==="utf8"){buf=UTF8ArrayToString(buf)}FS.close(stream);return buf},writeFile(path,data,opts={}){opts.flags=opts.flags??577;var stream=FS.open(path,opts.flags,opts.mode);data=FS_fileDataToTypedArray(data);FS.write(stream,data,0,data.byteLength,undefined,opts.canOwn);FS.close(stream)},cwd:()=>FS.currentPath,chdir(path){var lookup=FS.lookupPath(path,{follow:true});if(lookup.node===null){throw new FS.ErrnoError(44)}if(!FS.isDir(lookup.node.mode)){throw new FS.ErrnoError(54)}var errCode=FS.nodePermissions(lookup.node,"x");if(errCode){throw new FS.ErrnoError(errCode)}FS.currentPath=lookup.path},createDefaultDirectories(){FS.mkdir("/tmp");FS.mkdir("/home");FS.mkdir("/home/web_user")},createDefaultDevices(){FS.mkdir("/dev");FS.registerDevice(FS.makedev(1,3),{read:()=>0,write:(stream,buffer,offset,length,pos)=>length,llseek:()=>0});FS.mkdev("/dev/null",FS.makedev(1,3));TTY.register(FS.makedev(5,0),TTY.default_tty_ops);TTY.register(FS.makedev(6,0),TTY.default_tty1_ops);FS.mkdev("/dev/tty",FS.makedev(5,0));FS.mkdev("/dev/tty1",FS.makedev(6,0));var randomBuffer=new Uint8Array(1024),randomLeft=0;var randomByte=()=>{if(!randomLeft){randomFill(randomBuffer);randomLeft=randomBuffer.byteLength}return randomBuffer[--randomLeft]};FS.createDevice("/dev","random",randomByte);FS.createDevice("/dev","urandom",randomByte);FS.mkdir("/dev/shm");FS.mkdir("/dev/shm/tmp")},createSpecialDirectories(){FS.mkdir("/proc");var proc_self=FS.mkdir("/proc/self");FS.mkdir("/proc/self/fd");FS.mount({mount(){var node=FS.createNode(proc_self,"fd",16895,73);node.stream_ops={llseek:MEMFS.stream_ops.llseek};node.node_ops={lookup(parent,name){var fd=+name;var stream=FS.getStreamChecked(fd);var ret={parent:null,mount:{mountpoint:"fake"},node_ops:{readlink:()=>stream.path},id:fd+1};ret.parent=ret;return ret},readdir(){return Array.from(FS.streams.entries()).filter(([k,v])=>v).map(([k,v])=>k.toString())}};return node}},{},"/proc/self/fd")},createStandardStreams(input,output,error){if(input){FS.createDevice("/dev","stdin",input)}else{FS.symlink("/dev/tty","/dev/stdin")}if(output){FS.createDevice("/dev","stdout",null,output)}else{FS.symlink("/dev/tty","/dev/stdout")}if(error){FS.createDevice("/dev","stderr",null,error)}else{FS.symlink("/dev/tty1","/dev/stderr")}var stdin=FS.open("/dev/stdin",0);var stdout=FS.open("/dev/stdout",1);var stderr=FS.open("/dev/stderr",1)},staticInit(){FS.nameTable=new Array(4096);FS.mount(MEMFS,{},"/");FS.createDefaultDirectories();FS.createDefaultDevices();FS.createSpecialDirectories();FS.filesystems={MEMFS}},init(input,output,error){FS.initialized=true;input??=Module["stdin"];output??=Module["stdout"];error??=Module["stderr"];FS.createStandardStreams(input,output,error)},quit(){FS.initialized=false;for(var stream of FS.streams){if(stream){FS.close(stream)}}},findObject(path,dontResolveLastLink){var ret=FS.analyzePath(path,dontResolveLastLink);if(!ret.exists){return null}return ret.object},analyzePath(path,dontResolveLastLink){try{var lookup=FS.lookupPath(path,{follow:!dontResolveLastLink});path=lookup.path}catch(e){}var ret={isRoot:false,exists:false,error:0,name:null,path:null,object:null,parentExists:false,parentPath:null,parentObject:null};try{var lookup=FS.lookupPath(path,{parent:true});ret.parentExists=true;ret.parentPath=lookup.path;ret.parentObject=lookup.node;ret.name=PATH.basename(path);lookup=FS.lookupPath(path,{follow:!dontResolveLastLink});ret.exists=true;ret.path=lookup.path;ret.object=lookup.node;ret.name=lookup.node.name;ret.isRoot=lookup.path==="/"}catch(e){ret.error=e.errno}return ret},createPath(parent,path,canRead,canWrite){parent=typeof parent=="string"?parent:FS.getPath(parent);var parts=path.split("/").reverse();while(parts.length){var part=parts.pop();if(!part)continue;var current=PATH.join2(parent,part);try{FS.mkdir(current)}catch(e){if(e.errno!=20)throw e}parent=current}return current},createFile(parent,name,properties,canRead,canWrite){var path=PATH.join2(typeof parent=="string"?parent:FS.getPath(parent),name);var mode=FS_getMode(canRead,canWrite);return FS.create(path,mode)},createDataFile(parent,name,data,canRead,canWrite,canOwn){var path=name;if(parent){parent=typeof parent=="string"?parent:FS.getPath(parent);path=name?PATH.join2(parent,name):parent}var mode=FS_getMode(canRead,canWrite);var node=FS.create(path,mode);if(data){data=FS_fileDataToTypedArray(data);FS.chmod(node,mode|146);var stream=FS.open(node,577);FS.write(stream,data,0,data.length,0,canOwn);FS.close(stream);FS.chmod(node,mode)}},createDevice(parent,name,input,output){var path=PATH.join2(typeof parent=="string"?parent:FS.getPath(parent),name);var mode=FS_getMode(!!input,!!output);FS.createDevice.major??=64;var dev=FS.makedev(FS.createDevice.major++,0);FS.registerDevice(dev,{open(stream){stream.seekable=false},close(stream){if(output?.buffer?.length){output(10)}},read(stream,buffer,offset,length,pos){var bytesRead=0;for(var i=0;i<length;i++){var result;try{result=input()}catch(e){throw new FS.ErrnoError(29)}if(result===undefined&&!bytesRead){throw new FS.ErrnoError(6)}if(result===null||result===undefined)break;bytesRead++;buffer[offset+i]=result}if(bytesRead){stream.node.atime=Date.now()}return bytesRead},write(stream,buffer,offset,length,pos){for(var i=0;i<length;i++){try{output(buffer[offset+i])}catch(e){throw new FS.ErrnoError(29)}}if(length){stream.node.mtime=stream.node.ctime=Date.now()}return i}});return FS.mkdev(path,mode,dev)},forceLoadFile(obj){if(obj.isDevice||obj.isFolder||obj.link||obj.contents)return true;if(globalThis.XMLHttpRequest){abort("Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.")}else{try{obj.contents=readBinary(obj.url)}catch(e){throw new FS.ErrnoError(29)}}},createLazyFile(parent,name,url,canRead,canWrite){class LazyUint8Array{lengthKnown=false;chunks=[];get(idx){if(idx>this.length-1||idx<0){return undefined}var chunkOffset=idx%this.chunkSize;var chunkNum=idx/this.chunkSize|0;return this.getter(chunkNum)[chunkOffset]}setDataGetter(getter){this.getter=getter}cacheLength(){var xhr=new XMLHttpRequest;xhr.open("HEAD",url,false);xhr.send(null);if(!(xhr.status>=200&&xhr.status<300||xhr.status===304))abort(`Couldn't load ${url}. Status: ${xhr.status}`);var datalength=Number(xhr.getResponseHeader("Content-length"));var header;var hasByteServing=(header=xhr.getResponseHeader("Accept-Ranges"))&&header==="bytes";var usesGzip=(header=xhr.getResponseHeader("Content-Encoding"))&&header==="gzip";var chunkSize=1024*1024;if(!hasByteServing)chunkSize=datalength;var doXHR=(from,to)=>{if(from>to)abort(`invalid range (${from}, ${to}) or no bytes requested!`);if(to>datalength-1)abort(`only ${datalength} bytes available! programmer error!`);var xhr=new XMLHttpRequest;xhr.open("GET",url,false);if(datalength!==chunkSize)xhr.setRequestHeader("Range",`bytes=${from}-${to}`);xhr.responseType="arraybuffer";if(xhr.overrideMimeType){xhr.overrideMimeType("text/plain; charset=x-user-defined")}xhr.send(null);if(!(xhr.status>=200&&xhr.status<300||xhr.status===304))abort(`Couldn't load ${url}. Status: ${xhr.status}`);if(xhr.response!==undefined){return new Uint8Array(xhr.response||[])}return intArrayFromString(xhr.responseText??"",true)};var lazyArray=this;lazyArray.setDataGetter(chunkNum=>{var start=chunkNum*chunkSize;var end=(chunkNum+1)*chunkSize-1;end=Math.min(end,datalength-1);if(typeof lazyArray.chunks[chunkNum]=="undefined"){lazyArray.chunks[chunkNum]=doXHR(start,end)}if(typeof lazyArray.chunks[chunkNum]=="undefined")abort("doXHR failed!");return lazyArray.chunks[chunkNum]});if(usesGzip||!datalength){chunkSize=datalength=1;datalength=this.getter(0).length;chunkSize=datalength;out("LazyFiles on gzip forces download of the whole file when length is accessed")}this._length=datalength;this._chunkSize=chunkSize;this.lengthKnown=true}get length(){if(!this.lengthKnown){this.cacheLength()}return this._length}get chunkSize(){if(!this.lengthKnown){this.cacheLength()}return this._chunkSize}}if(globalThis.XMLHttpRequest){if(!ENVIRONMENT_IS_WORKER)abort("Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc");var lazyArray=new LazyUint8Array;var properties={isDevice:false,contents:lazyArray}}else{var properties={isDevice:false,url}}var node=FS.createFile(parent,name,properties,canRead,canWrite);if(properties.contents){node.contents=properties.contents}else if(properties.url){node.contents=null;node.url=properties.url}Object.defineProperties(node,{usedBytes:{get:function(){return this.contents.length}}});var stream_ops={};for(const[key,fn]of Object.entries(node.stream_ops)){stream_ops[key]=(...args)=>{FS.forceLoadFile(node);return fn(...args)}}function writeChunks(stream,buffer,offset,length,position){var contents=stream.node.contents;if(position>=contents.length)return 0;var size=Math.min(contents.length-position,length);if(contents.slice){for(var i=0;i<size;i++){buffer[offset+i]=contents[position+i]}}else{for(var i=0;i<size;i++){buffer[offset+i]=contents.get(position+i)}}return size}stream_ops.read=(stream,buffer,offset,length,position)=>{FS.forceLoadFile(node);return writeChunks(stream,buffer,offset,length,position)};stream_ops.mmap=(stream,length,position,prot,flags)=>{FS.forceLoadFile(node);var ptr=mmapAlloc(length);if(!ptr){throw new FS.ErrnoError(48)}writeChunks(stream,HEAP8,ptr,length,position);return{ptr,allocated:true}};node.stream_ops=stream_ops;return node}};var UTF8ToString=(ptr,maxBytesToRead,ignoreNul)=>ptr?UTF8ArrayToString(HEAPU8,ptr,maxBytesToRead,ignoreNul):"";var HEAP64;var SYSCALLS={currentUmask:18,calculateAt(dirfd,path,allowEmpty){if(PATH.isAbs(path)){return path}var dir;if(dirfd===-100){dir=FS.cwd()}else{var dirstream=SYSCALLS.getStreamFromFD(dirfd);dir=dirstream.path}if(path.length==0){if(!allowEmpty){throw new FS.ErrnoError(44)}return dir}return dir+"/"+path},writeStat(buf,stat){HEAPU32[buf>>2]=stat.dev;HEAPU32[buf+4>>2]=stat.mode;HEAPU32[buf+8>>2]=stat.nlink;HEAPU32[buf+12>>2]=stat.uid;HEAPU32[buf+16>>2]=stat.gid;HEAPU32[buf+20>>2]=stat.rdev;HEAP64[buf+24>>3]=BigInt(stat.size);HEAP32[buf+32>>2]=4096;HEAP32[buf+36>>2]=stat.blocks;var atime=stat.atime.getTime();var mtime=stat.mtime.getTime();var ctime=stat.ctime.getTime();HEAP64[buf+40>>3]=BigInt(Math.floor(atime/1e3));HEAPU32[buf+48>>2]=atime%1e3*1e3*1e3;HEAP64[buf+56>>3]=BigInt(Math.floor(mtime/1e3));HEAPU32[buf+64>>2]=mtime%1e3*1e3*1e3;HEAP64[buf+72>>3]=BigInt(Math.floor(ctime/1e3));HEAPU32[buf+80>>2]=ctime%1e3*1e3*1e3;HEAP64[buf+88>>3]=BigInt(stat.ino);return 0},writeStatFs(buf,stats){HEAPU32[buf+4>>2]=stats.bsize;HEAPU32[buf+60>>2]=stats.bsize;HEAP64[buf+8>>3]=BigInt(stats.blocks);HEAP64[buf+16>>3]=BigInt(stats.bfree);HEAP64[buf+24>>3]=BigInt(stats.bavail);HEAP64[buf+32>>3]=BigInt(stats.files);HEAP64[buf+40>>3]=BigInt(stats.ffree);HEAPU32[buf+48>>2]=stats.fsid;HEAPU32[buf+64>>2]=stats.flags;HEAPU32[buf+56>>2]=stats.namelen},doMsync(addr,stream,len,flags,offset){if(!FS.isFile(stream.node.mode)){throw new FS.ErrnoError(43)}if(flags&2){return 0}var buffer=HEAPU8.subarray(addr,addr+len);FS.msync(stream,buffer,offset,len,flags)},getStreamFromFD(fd){var stream=FS.getStreamChecked(fd);return stream},varargs:undefined,getStr(ptr){var ret=UTF8ToString(ptr);return ret}};var HEAP16;function ___syscall_fcntl64(fd,cmd,varargs){SYSCALLS.varargs=varargs;try{var stream=SYSCALLS.getStreamFromFD(fd);switch(cmd){case 0:{var arg=syscallGetVarargI();if(arg<0){return-28}while(FS.streams[arg]){arg++}var newStream;newStream=FS.dupStream(stream,arg);return newStream.fd}case 1:case 2:return 0;case 3:return stream.flags;case 4:{var arg=syscallGetVarargI();var mask=289792;stream.flags=stream.flags&~mask|arg&mask;return 0}case 12:{var arg=syscallGetVarargP();var offset=0;HEAP16[arg+offset>>1]=2;return 0}case 13:case 14:return 0}return-28}catch(e){if(typeof FS=="undefined"||!(e.name==="ErrnoError"))throw e;return-e.errno}}function ___syscall_fstat64(fd,buf){try{return SYSCALLS.writeStat(buf,FS.fstat(fd))}catch(e){if(typeof FS=="undefined"||!(e.name==="ErrnoError"))throw e;return-e.errno}}var stringToUTF8=(str,outPtr,maxBytesToWrite)=>stringToUTF8Array(str,HEAPU8,outPtr,maxBytesToWrite);function ___syscall_getcwd(buf,size){try{if(!size)return-28;var cwd=FS.cwd();var cwdLengthInBytes=lengthBytesUTF8(cwd)+1;if(size<cwdLengthInBytes)return-68;stringToUTF8(cwd,buf,size);return cwdLengthInBytes}catch(e){if(typeof FS=="undefined"||!(e.name==="ErrnoError"))throw e;return-e.errno}}function ___syscall_getdents64(fd,dirp,count){try{var stream=SYSCALLS.getStreamFromFD(fd);stream.getdents||=FS.readdir(stream.path);var struct_size=280;var pos=0;var off=FS.llseek(stream,0,1);var startIdx=Math.floor(off/struct_size);var endIdx=Math.min(stream.getdents.length,startIdx+Math.floor(count/struct_size));for(var idx=startIdx;idx<endIdx;idx++){var id;var type;var name=stream.getdents[idx];if(name==="."){id=stream.node.id;type=4}else if(name===".."){var lookup=FS.lookupPath(stream.path,{parent:true});id=lookup.node.id;type=4}else{var child;try{child=FS.lookupNode(stream.node,name)}catch(e){if(e?.errno===28){continue}throw e}id=child.id;type=FS.isChrdev(child.mode)?2:FS.isDir(child.mode)?4:FS.isLink(child.mode)?10:8}HEAP64[dirp+pos>>3]=BigInt(id);HEAP64[dirp+pos+8>>3]=BigInt((idx+1)*struct_size);HEAP16[dirp+pos+16>>1]=280;HEAP8[dirp+pos+18]=type;stringToUTF8(name,dirp+pos+19,256);pos+=struct_size}FS.llseek(stream,idx*struct_size,0);return pos}catch(e){if(typeof FS=="undefined"||!(e.name==="ErrnoError"))throw e;return-e.errno}}function ___syscall_ioctl(fd,op,varargs){SYSCALLS.varargs=varargs;try{var stream=SYSCALLS.getStreamFromFD(fd);switch(op){case 21509:{if(!stream.tty)return-59;return 0}case 21505:{if(!stream.tty)return-59;if(stream.tty.ops.ioctl_tcgets){var termios=stream.tty.ops.ioctl_tcgets(stream);var argp=syscallGetVarargP();HEAP32[argp>>2]=termios.c_iflag||0;HEAP32[argp+4>>2]=termios.c_oflag||0;HEAP32[argp+8>>2]=termios.c_cflag||0;HEAP32[argp+12>>2]=termios.c_lflag||0;for(var i=0;i<32;i++){HEAP8[argp+i+17]=termios.c_cc[i]||0}return 0}return 0}case 21510:case 21511:case 21512:{if(!stream.tty)return-59;return 0}case 21506:case 21507:case 21508:{if(!stream.tty)return-59;if(stream.tty.ops.ioctl_tcsets){var argp=syscallGetVarargP();var c_iflag=HEAP32[argp>>2];var c_oflag=HEAP32[argp+4>>2];var c_cflag=HEAP32[argp+8>>2];var c_lflag=HEAP32[argp+12>>2];var c_cc=[];for(var i=0;i<32;i++){c_cc.push(HEAP8[argp+i+17])}return stream.tty.ops.ioctl_tcsets(stream.tty,op,{c_iflag,c_oflag,c_cflag,c_lflag,c_cc})}return 0}case 21519:{if(!stream.tty)return-59;var argp=syscallGetVarargP();HEAP32[argp>>2]=0;return 0}case 21520:{if(!stream.tty)return-59;return-28}case 21537:case 21531:{var argp=syscallGetVarargP();return FS.ioctl(stream,op,argp)}case 21523:{if(!stream.tty)return-59;if(stream.tty.ops.ioctl_tiocgwinsz){var winsize=stream.tty.ops.ioctl_tiocgwinsz(stream.tty);var argp=syscallGetVarargP();HEAP16[argp>>1]=winsize[0];HEAP16[argp+2>>1]=winsize[1]}return 0}case 21524:{if(!stream.tty)return-59;return 0}case 21515:{if(!stream.tty)return-59;return 0}default:return-28}}catch(e){if(typeof FS=="undefined"||!(e.name==="ErrnoError"))throw e;return-e.errno}}function ___syscall_lstat64(path,buf){try{path=SYSCALLS.getStr(path);return SYSCALLS.writeStat(buf,FS.lstat(path))}catch(e){if(typeof FS=="undefined"||!(e.name==="ErrnoError"))throw e;return-e.errno}}function ___syscall_mkdirat(dirfd,path,mode){try{path=SYSCALLS.getStr(path);path=SYSCALLS.calculateAt(dirfd,path);mode&=~SYSCALLS.currentUmask;FS.mkdir(path,mode,0);return 0}catch(e){if(typeof FS=="undefined"||!(e.name==="ErrnoError"))throw e;return-e.errno}}function ___syscall_newfstatat(dirfd,path,buf,flags){try{path=SYSCALLS.getStr(path);var nofollow=flags&256;var allowEmpty=flags&4096;flags=flags&~6400;path=SYSCALLS.calculateAt(dirfd,path,allowEmpty);return SYSCALLS.writeStat(buf,nofollow?FS.lstat(path):FS.stat(path))}catch(e){if(typeof FS=="undefined"||!(e.name==="ErrnoError"))throw e;return-e.errno}}function ___syscall_openat(dirfd,path,flags,varargs){SYSCALLS.varargs=varargs;try{path=SYSCALLS.getStr(path);path=SYSCALLS.calculateAt(dirfd,path);var mode=varargs?syscallGetVarargI():0;if(flags&64){mode&=~SYSCALLS.currentUmask}return FS.open(path,flags,mode).fd}catch(e){if(typeof FS=="undefined"||!(e.name==="ErrnoError"))throw e;return-e.errno}}function ___syscall_readlinkat(dirfd,path,buf,bufsize){try{path=SYSCALLS.getStr(path);path=SYSCALLS.calculateAt(dirfd,path);if(bufsize<=0)return-28;var ret=FS.readlink(path);var len=Math.min(bufsize,lengthBytesUTF8(ret));var endChar=HEAP8[buf+len];stringToUTF8(ret,buf,bufsize+1);HEAP8[buf+len]=endChar;return len}catch(e){if(typeof FS=="undefined"||!(e.name==="ErrnoError"))throw e;return-e.errno}}function ___syscall_rmdir(path){try{path=SYSCALLS.getStr(path);FS.rmdir(path);return 0}catch(e){if(typeof FS=="undefined"||!(e.name==="ErrnoError"))throw e;return-e.errno}}function ___syscall_stat64(path,buf){try{path=SYSCALLS.getStr(path);return SYSCALLS.writeStat(buf,FS.stat(path))}catch(e){if(typeof FS=="undefined"||!(e.name==="ErrnoError"))throw e;return-e.errno}}function ___syscall_unlinkat(dirfd,path,flags){try{path=SYSCALLS.getStr(path);path=SYSCALLS.calculateAt(dirfd,path);if(!flags){FS.unlink(path)}else if(flags===512){FS.rmdir(path)}else{return-28}return 0}catch(e){if(typeof FS=="undefined"||!(e.name==="ErrnoError"))throw e;return-e.errno}}var __abort_js=()=>abort("");var INT53_MAX=9007199254740992;var INT53_MIN=-9007199254740992;var bigintToI53Checked=num=>num<INT53_MIN||num>INT53_MAX?NaN:Number(num);function __gmtime_js(time,tmPtr){time=bigintToI53Checked(time);var date=new Date(time*1e3);if(isNaN(date.getTime())){return 1}HEAP32[tmPtr>>2]=date.getUTCSeconds();HEAP32[tmPtr+4>>2]=date.getUTCMinutes();HEAP32[tmPtr+8>>2]=date.getUTCHours();HEAP32[tmPtr+12>>2]=date.getUTCDate();HEAP32[tmPtr+16>>2]=date.getUTCMonth();HEAP32[tmPtr+20>>2]=date.getUTCFullYear()-1900;HEAP32[tmPtr+24>>2]=date.getUTCDay();var start=Date.UTC(date.getUTCFullYear(),0,1,0,0,0,0);var yday=(date.getTime()-start)/(1e3*60*60*24)|0;HEAP32[tmPtr+28>>2]=yday;return 0}var isLeapYear=year=>year%4===0&&(year%100!==0||year%400===0);var MONTH_DAYS_LEAP_CUMULATIVE=[0,31,60,91,121,152,182,213,244,274,305,335];var MONTH_DAYS_REGULAR_CUMULATIVE=[0,31,59,90,120,151,181,212,243,273,304,334];var ydayFromDate=date=>{var leap=isLeapYear(date.getFullYear());var monthDaysCumulative=leap?MONTH_DAYS_LEAP_CUMULATIVE:MONTH_DAYS_REGULAR_CUMULATIVE;var yday=monthDaysCumulative[date.getMonth()]+date.getDate()-1;return yday};function __localtime_js(time,tmPtr){time=bigintToI53Checked(time);var date=new Date(time*1e3);if(isNaN(date.getTime())){return 1}HEAP32[tmPtr>>2]=date.getSeconds();HEAP32[tmPtr+4>>2]=date.getMinutes();HEAP32[tmPtr+8>>2]=date.getHours();HEAP32[tmPtr+12>>2]=date.getDate();HEAP32[tmPtr+16>>2]=date.getMonth();HEAP32[tmPtr+20>>2]=date.getFullYear()-1900;HEAP32[tmPtr+24>>2]=date.getDay();var yday=ydayFromDate(date)|0;HEAP32[tmPtr+28>>2]=yday;HEAP32[tmPtr+36>>2]=-(date.getTimezoneOffset()*60);var start=new Date(date.getFullYear(),0,1);var summerOffset=new Date(date.getFullYear(),6,1).getTimezoneOffset();var winterOffset=start.getTimezoneOffset();var dst=(summerOffset!=winterOffset&&date.getTimezoneOffset()==Math.min(winterOffset,summerOffset))|0;HEAP32[tmPtr+32>>2]=dst;return 0}var __mktime_js=function(tmPtr){var ret=(()=>{var date=new Date(HEAP32[tmPtr+20>>2]+1900,HEAP32[tmPtr+16>>2],HEAP32[tmPtr+12>>2],HEAP32[tmPtr+8>>2],HEAP32[tmPtr+4>>2],HEAP32[tmPtr>>2],0);if(isNaN(date.getTime())){return-1}var dst=HEAP32[tmPtr+32>>2];var guessedOffset=date.getTimezoneOffset();var start=new Date(date.getFullYear(),0,1);var summerOffset=new Date(date.getFullYear(),6,1).getTimezoneOffset();var winterOffset=start.getTimezoneOffset();var dstOffset=Math.min(winterOffset,summerOffset);if(dst<0){dst=Number(summerOffset!=winterOffset&&dstOffset==guessedOffset)}else if(dst>0!=(dstOffset==guessedOffset)){var nonDstOffset=Math.max(winterOffset,summerOffset);var trueOffset=dst>0?dstOffset:nonDstOffset;date.setTime(date.getTime()+(trueOffset-guessedOffset)*6e4);if(isNaN(date.getTime())){return-1}}HEAP32[tmPtr+32>>2]=dst;HEAP32[tmPtr+24>>2]=date.getDay();var yday=ydayFromDate(date)|0;HEAP32[tmPtr+28>>2]=yday;HEAP32[tmPtr>>2]=date.getSeconds();HEAP32[tmPtr+4>>2]=date.getMinutes();HEAP32[tmPtr+8>>2]=date.getHours();HEAP32[tmPtr+12>>2]=date.getDate();HEAP32[tmPtr+16>>2]=date.getMonth();HEAP32[tmPtr+20>>2]=date.getYear();return date.getTime()/1e3})();return BigInt(ret)};function __mmap_js(len,prot,flags,fd,offset,allocated,addr){offset=bigintToI53Checked(offset);try{var stream=SYSCALLS.getStreamFromFD(fd);var res=FS.mmap(stream,len,offset,prot,flags);var ptr=res.ptr;HEAP32[allocated>>2]=res.allocated;HEAPU32[addr>>2]=ptr;return 0}catch(e){if(typeof FS=="undefined"||!(e.name==="ErrnoError"))throw e;return-e.errno}}function __munmap_js(addr,len,prot,flags,fd,offset){offset=bigintToI53Checked(offset);try{var stream=SYSCALLS.getStreamFromFD(fd);if(prot&2){SYSCALLS.doMsync(addr,stream,len,flags,offset)}}catch(e){if(typeof FS=="undefined"||!(e.name==="ErrnoError"))throw e;return-e.errno}}var __tzset_js=(timezone,daylight,std_name,dst_name)=>{var currentYear=(new Date).getFullYear();var winter=new Date(currentYear,0,1);var summer=new Date(currentYear,6,1);var winterOffset=winter.getTimezoneOffset();var summerOffset=summer.getTimezoneOffset();var stdTimezoneOffset=Math.max(winterOffset,summerOffset);HEAPU32[timezone>>2]=stdTimezoneOffset*60;HEAP32[daylight>>2]=Number(winterOffset!=summerOffset);var extractZone=timezoneOffset=>{var sign=timezoneOffset>=0?"-":"+";var absOffset=Math.abs(timezoneOffset);var hours=String(Math.floor(absOffset/60)).padStart(2,"0");var minutes=String(absOffset%60).padStart(2,"0");return`UTC${sign}${hours}${minutes}`};var winterName=extractZone(winterOffset);var summerName=extractZone(summerOffset);if(summerOffset<winterOffset){stringToUTF8(winterName,std_name,17);stringToUTF8(summerName,dst_name,17)}else{stringToUTF8(winterName,dst_name,17);stringToUTF8(summerName,std_name,17)}};var _emscripten_get_now=()=>performance.now();var _emscripten_date_now=()=>Date.now();var nowIsMonotonic=1;var checkWasiClock=clock_id=>clock_id>=0&&clock_id<=3;function _clock_time_get(clk_id,ignored_precision,ptime){ignored_precision=bigintToI53Checked(ignored_precision);if(!checkWasiClock(clk_id)){return 28}var now;if(clk_id===0){now=_emscripten_date_now()}else if(nowIsMonotonic){now=_emscripten_get_now()}else{return 52}var nsec=Math.round(now*1e3*1e3);HEAP64[ptime>>3]=BigInt(nsec);return 0}var readEmAsmArgsArray=[];var HEAPF64;var readEmAsmArgs=(sigPtr,buf)=>{readEmAsmArgsArray.length=0;var ch;while(ch=HEAPU8[sigPtr++]){var wide=ch!=105;wide&=ch!=112;buf+=wide&&buf%8?4:0;readEmAsmArgsArray.push(ch==112?HEAPU32[buf>>2]:ch==106?HEAP64[buf>>3]:ch==105?HEAP32[buf>>2]:HEAPF64[buf>>3]);buf+=wide?8:4}return readEmAsmArgsArray};var runEmAsmFunction=(code,sigPtr,argbuf)=>{var args=readEmAsmArgs(sigPtr,argbuf);return ASM_CONSTS[code](...args)};var _emscripten_asm_const_int=(code,sigPtr,argbuf)=>runEmAsmFunction(code,sigPtr,argbuf);var _emscripten_errn=(str,len)=>err(UTF8ToString(str,len));var getHeapMax=()=>2147483648;var _emscripten_get_heap_max=()=>getHeapMax();var UNWIND_CACHE={};var stringToNewUTF8=str=>{var size=lengthBytesUTF8(str)+1;var ret=_malloc(size);if(ret)stringToUTF8(str,ret,size);return ret};var convertFrameToPC=frame=>{var match;if(match=/\bwasm-function\[\d+\]:(0x[0-9a-f]+)/.exec(frame)){return+match[1]}else if(match=/:(\d+):\d+(?:\)|$)/.exec(frame)){return 2147483648|+match[1]}return 0};var saveInUnwindCache=callstack=>{for(var line of callstack){var pc=convertFrameToPC(line);if(pc){UNWIND_CACHE[pc]=line}}};var jsStackTrace=()=>(new Error).stack.toString();var _emscripten_stack_snapshot=()=>{var callstack=jsStackTrace().split("\n");if(callstack[0]=="Error"){callstack.shift()}saveInUnwindCache(callstack);UNWIND_CACHE.last_addr=convertFrameToPC(callstack[3]);UNWIND_CACHE.last_stack=callstack;return UNWIND_CACHE.last_addr};var _emscripten_pc_get_function=pc=>{var frame=UNWIND_CACHE[pc];if(!frame)return 0;var name;var match;if(match=/^\s+at .*\.wasm\.(.*) \(.*\)$/.exec(frame)){name=match[1]}else if(match=/^\s+at (.*) \(.*\)$/.exec(frame)){name=match[1]}else if(match=/^(.+?)@/.exec(frame)){name=match[1]}else{return 0}_free(_emscripten_pc_get_function.ret??0);_emscripten_pc_get_function.ret=stringToNewUTF8(name);return _emscripten_pc_get_function.ret};var growMemory=size=>{var oldHeapSize=wasmMemory.buffer.byteLength;var pages=(size-oldHeapSize+65535)/65536|0;try{wasmMemory.grow(pages);updateMemoryViews();return 1}catch(e){}};var _emscripten_resize_heap=requestedSize=>{var oldSize=HEAPU8.length;requestedSize>>>=0;var maxHeapSize=getHeapMax();if(requestedSize>maxHeapSize){return false}for(var cutDown=1;cutDown<=4;cutDown*=2){var overGrownHeapSize=oldSize*(1+.2/cutDown);overGrownHeapSize=Math.min(overGrownHeapSize,requestedSize+100663296);var newSize=Math.min(maxHeapSize,alignMemory(Math.max(requestedSize,overGrownHeapSize),65536));var replacement=growMemory(newSize);if(replacement){return true}}return false};var _emscripten_stack_unwind_buffer=(addr,buffer,count)=>{var stack;if(UNWIND_CACHE.last_addr==addr){stack=UNWIND_CACHE.last_stack}else{stack=jsStackTrace().split("\n");if(stack[0]=="Error"){stack.shift()}saveInUnwindCache(stack)}var offset=3;while(stack[offset]&&convertFrameToPC(stack[offset])!=addr){++offset}for(var i=0;i<count&&stack[i+offset];++i){HEAPU32[buffer+i*4>>2]=convertFrameToPC(stack[i+offset])}return i};var ENV={};var getExecutableName=()=>thisProgram;var getEnvStrings=()=>{if(!getEnvStrings.strings){var lang=(globalThis.navigator?.language??"C").replace("-","_")+".UTF-8";var env={USER:"web_user",LOGNAME:"web_user",PATH:"/",PWD:"/",HOME:"/home/web_user",LANG:lang,_:getExecutableName()};for(var x in ENV){if(ENV[x]===undefined)delete env[x];else env[x]=ENV[x]}var strings=[];for(var x in env){strings.push(`${x}=${env[x]}`)}getEnvStrings.strings=strings}return getEnvStrings.strings};var _environ_get=(__environ,environ_buf)=>{var bufSize=0;var envp=0;for(var string of getEnvStrings()){var ptr=environ_buf+bufSize;HEAPU32[__environ+envp>>2]=ptr;bufSize+=stringToUTF8(string,ptr,Infinity)+1;envp+=4}return 0};var _environ_sizes_get=(penviron_count,penviron_buf_size)=>{var strings=getEnvStrings();HEAPU32[penviron_count>>2]=strings.length;var bufSize=0;for(var string of strings){bufSize+=lengthBytesUTF8(string)+1}HEAPU32[penviron_buf_size>>2]=bufSize;return 0};var runtimeKeepaliveCounter=0;var keepRuntimeAlive=()=>noExitRuntime||runtimeKeepaliveCounter>0;var _proc_exit=code=>{EXITSTATUS=code;if(!keepRuntimeAlive()){Module["onExit"]?.(code);ABORT=true}quit_(code,new ExitStatus(code))};var exitJS=(status,implicit)=>{EXITSTATUS=status;_proc_exit(status)};var _exit=exitJS;function _fd_close(fd){try{var stream=SYSCALLS.getStreamFromFD(fd);FS.close(stream);return 0}catch(e){if(typeof FS=="undefined"||!(e.name==="ErrnoError"))throw e;return e.errno}}var doReadv=(stream,iov,iovcnt,offset)=>{var ret=0;for(var i=0;i<iovcnt;i++){var ptr=HEAPU32[iov>>2];var len=HEAPU32[iov+4>>2];iov+=8;try{var curr=FS.read(stream,HEAP8,ptr,len,offset)}catch(e){if(ret>0&&e instanceof FS.ErrnoError&&(e.errno==6||e.errno==6)){break}throw e}if(curr<0)return-1;ret+=curr;if(curr<len)break;if(typeof offset!="undefined"){offset+=curr}}return ret};function _fd_read(fd,iov,iovcnt,pnum){try{var stream=SYSCALLS.getStreamFromFD(fd);var num=doReadv(stream,iov,iovcnt);HEAPU32[pnum>>2]=num;return 0}catch(e){if(typeof FS=="undefined"||!(e.name==="ErrnoError"))throw e;return e.errno}}function _fd_seek(fd,offset,whence,newOffset){offset=bigintToI53Checked(offset);try{if(isNaN(offset))return 22;var stream=SYSCALLS.getStreamFromFD(fd);FS.llseek(stream,offset,whence);HEAP64[newOffset>>3]=BigInt(stream.position);if(stream.getdents&&!offset&&whence===0)stream.getdents=null;return 0}catch(e){if(typeof FS=="undefined"||!(e.name==="ErrnoError"))throw e;return e.errno}}var doWritev=(stream,iov,iovcnt,offset)=>{if(iovcnt==1){return FS.write(stream,HEAP8,HEAPU32[iov>>2],HEAPU32[iov+4>>2],offset)}var total=0;for(var i=0,p=iov;i<iovcnt;i++,p+=8){total+=HEAPU32[p+4>>2]}var view=new Uint8Array(total);var voff=0;for(var i=0;i<iovcnt;i++,iov+=8){var ptr=HEAPU32[iov>>2];var len=HEAPU32[iov+4>>2];view.set(HEAPU8.subarray(ptr,ptr+len),voff);voff+=len}return FS.write(stream,view,0,total,offset)};function _fd_write(fd,iov,iovcnt,pnum){try{var stream=SYSCALLS.getStreamFromFD(fd);var num=doWritev(stream,iov,iovcnt);HEAPU32[pnum>>2]=num;return 0}catch(e){if(typeof FS=="undefined"||!(e.name==="ErrnoError"))throw e;return e.errno}}var getCFunc=ident=>{var func=Module["_"+ident];return func};var writeArrayToMemory=(array,buffer)=>{HEAP8.set(array,buffer)};var stackAlloc=sz=>__emscripten_stack_alloc(sz);var stringToUTF8OnStack=str=>{var size=lengthBytesUTF8(str)+1;var ret=stackAlloc(size);stringToUTF8(str,ret,size);return ret};var ccall=(ident,returnType,argTypes,args,opts)=>{var toC={string:str=>{var ret=0;if(str!==null&&str!==undefined&&str!==0){ret=stringToUTF8OnStack(str)}return ret},array:arr=>{var ret=stackAlloc(arr.length);writeArrayToMemory(arr,ret);return ret}};function convertReturnValue(ret){if(returnType==="string"){return UTF8ToString(ret)}if(returnType==="boolean")return Boolean(ret);return ret}var func=getCFunc(ident);var cArgs=[];var stack=0;if(args){for(var i=0;i<args.length;i++){var converter=toC[argTypes[i]];if(converter){if(!stack)stack=stackSave();cArgs[i]=converter(args[i])}else{cArgs[i]=args[i]}}}var ret=func(...cArgs);function onDone(ret){if(stack)stackRestore(stack);return convertReturnValue(ret)}ret=onDone(ret);return ret};var HEAPF32;function setValue(ptr,value,type="i8"){if(type.endsWith("*"))type="*";switch(type){case"i1":HEAP8[ptr]=value;break;case"i8":HEAP8[ptr]=value;break;case"i16":HEAP16[ptr>>1]=value;break;case"i32":HEAP32[ptr>>2]=value;break;case"i64":HEAP64[ptr>>3]=BigInt(value);break;case"float":HEAPF32[ptr>>2]=value;break;case"double":HEAPF64[ptr>>3]=value;break;case"*":HEAPU32[ptr>>2]=value;break;default:abort(`invalid type for setValue: ${type}`)}}function getValue(ptr,type="i8"){if(type.endsWith("*"))type="*";switch(type){case"i1":return HEAP8[ptr];case"i8":return HEAP8[ptr];case"i16":return HEAP16[ptr>>1];case"i32":return HEAP32[ptr>>2];case"i64":return HEAP64[ptr>>3];case"float":return HEAPF32[ptr>>2];case"double":return HEAPF64[ptr>>3];case"*":return HEAPU32[ptr>>2];default:abort(`invalid type for getValue: ${type}`)}}var FS_createPath=(...args)=>FS.createPath(...args);var FS_unlink=(...args)=>FS.unlink(...args);var FS_createLazyFile=(...args)=>FS.createLazyFile(...args);var FS_createDevice=(...args)=>FS.createDevice(...args);FS.createPreloadedFile=FS_createPreloadedFile;FS.preloadFile=FS_preloadFile;FS.staticInit();{if(Module["noExitRuntime"])noExitRuntime=Module["noExitRuntime"];if(Module["print"])out=Module["print"];if(Module["printErr"])err=Module["printErr"];if(Module["arguments"])programArgs=Module["arguments"];if(Module["thisProgram"])thisProgram=Module["thisProgram"];var preInit=Module["preInit"];if(preInit){if(typeof preInit=="function")Module["preInit"]=preInit=[preInit];while(preInit.length>0){preInit.shift()()}}}Module["addRunDependency"]=addRunDependency;Module["removeRunDependency"]=removeRunDependency;Module["ccall"]=ccall;Module["setValue"]=setValue;Module["getValue"]=getValue;Module["UTF8ToString"]=UTF8ToString;Module["stringToUTF8"]=stringToUTF8;Module["lengthBytesUTF8"]=lengthBytesUTF8;Module["FS_preloadFile"]=FS_preloadFile;Module["FS_unlink"]=FS_unlink;Module["FS_createPath"]=FS_createPath;Module["FS_createDevice"]=FS_createDevice;Module["FS"]=FS;Module["FS_createDataFile"]=FS_createDataFile;Module["FS_createLazyFile"]=FS_createLazyFile;var ASM_CONSTS={1230948:()=>typeof wasmOffsetConverter!=="undefined",1231005:($0,$1,$2,$3,$4)=>{if(typeof Module=="undefined"||!Module.MountedFiles){return 1}let fileName=UTF8ToString(Number($0>>>0));if(fileName.startsWith("./")){fileName=fileName.substring(2)}const fileData=Module.MountedFiles.get(fileName);if(!fileData){return 2}const offset=Number($1>>>0);const length=Number($2>>>0);const dataIdOrBuffer=Number($3>>>0);const loadType=$4;if(offset+length>fileData.byteLength){return 3}try{const data=fileData.subarray(offset,offset+length);switch(loadType){case 0:HEAPU8.set(data,dataIdOrBuffer);break;case 1:if(Module.webgpuUploadExternalBuffer){Module.webgpuUploadExternalBuffer(dataIdOrBuffer,data)}else{Module.jsepUploadExternalBuffer(dataIdOrBuffer,data)}break;default:return 4}return 0}catch{return 4}}};function HaveOffsetConverter(){return typeof wasmOffsetConverter!=="undefined"}var _MyPrint,_CopyHeap,_SherpaOnnxCreateOnlineRecognizer,_SherpaOnnxDestroyOnlineRecognizer,_SherpaOnnxCreateOnlineStream,_SherpaOnnxDestroyOnlineStream,_SherpaOnnxOnlineStreamAcceptWaveform,_SherpaOnnxIsOnlineStreamReady,_SherpaOnnxDecodeOnlineStream,_SherpaOnnxGetOnlineStreamResult,_SherpaOnnxDestroyOnlineRecognizerResult,_SherpaOnnxGetOnlineStreamResultAsJson,_SherpaOnnxDestroyOnlineStreamResultJson,_SherpaOnnxOnlineStreamReset,_SherpaOnnxOnlineStreamInputFinished,_SherpaOnnxOnlineStreamSetOption,_SherpaOnnxOnlineStreamGetOption,_SherpaOnnxOnlineStreamIsEndpoint,_SherpaOnnxCreateOfflineRecognizer,_SherpaOnnxOfflineRecognizerSetConfig,_SherpaOnnxDestroyOfflineRecognizer,_SherpaOnnxCreateOfflineStream,_SherpaOnnxDestroyOfflineStream,_SherpaOnnxAcceptWaveformOffline,_SherpaOnnxOfflineStreamSetOption,_SherpaOnnxOfflineStreamGetOption,_SherpaOnnxOfflineStreamHasOption,_SherpaOnnxDecodeOfflineStream,_SherpaOnnxDestroyOfflineRecognizerResult,_SherpaOnnxGetOfflineStreamResultAsJson,_SherpaOnnxDestroyOfflineStreamResultJson,_emscripten_builtin_memalign,_malloc,_free,__emscripten_stack_restore,__emscripten_stack_alloc,_emscripten_stack_get_current,memory,__indirect_function_table,wasmMemory;function assignWasmExports(wasmExports){_MyPrint=Module["_MyPrint"]=wasmExports["Q"];_CopyHeap=Module["_CopyHeap"]=wasmExports["R"];_SherpaOnnxCreateOnlineRecognizer=Module["_SherpaOnnxCreateOnlineRecognizer"]=wasmExports["S"];_SherpaOnnxDestroyOnlineRecognizer=Module["_SherpaOnnxDestroyOnlineRecognizer"]=wasmExports["T"];_SherpaOnnxCreateOnlineStream=Module["_SherpaOnnxCreateOnlineStream"]=wasmExports["U"];_SherpaOnnxDestroyOnlineStream=Module["_SherpaOnnxDestroyOnlineStream"]=wasmExports["V"];_SherpaOnnxOnlineStreamAcceptWaveform=Module["_SherpaOnnxOnlineStreamAcceptWaveform"]=wasmExports["W"];_SherpaOnnxIsOnlineStreamReady=Module["_SherpaOnnxIsOnlineStreamReady"]=wasmExports["X"];_SherpaOnnxDecodeOnlineStream=Module["_SherpaOnnxDecodeOnlineStream"]=wasmExports["Y"];_SherpaOnnxGetOnlineStreamResult=Module["_SherpaOnnxGetOnlineStreamResult"]=wasmExports["Z"];_SherpaOnnxDestroyOnlineRecognizerResult=Module["_SherpaOnnxDestroyOnlineRecognizerResult"]=wasmExports["_"];_SherpaOnnxGetOnlineStreamResultAsJson=Module["_SherpaOnnxGetOnlineStreamResultAsJson"]=wasmExports["$"];_SherpaOnnxDestroyOnlineStreamResultJson=Module["_SherpaOnnxDestroyOnlineStreamResultJson"]=wasmExports["aa"];_SherpaOnnxOnlineStreamReset=Module["_SherpaOnnxOnlineStreamReset"]=wasmExports["ba"];_SherpaOnnxOnlineStreamInputFinished=Module["_SherpaOnnxOnlineStreamInputFinished"]=wasmExports["ca"];_SherpaOnnxOnlineStreamSetOption=Module["_SherpaOnnxOnlineStreamSetOption"]=wasmExports["da"];_SherpaOnnxOnlineStreamGetOption=Module["_SherpaOnnxOnlineStreamGetOption"]=wasmExports["ea"];_SherpaOnnxOnlineStreamIsEndpoint=Module["_SherpaOnnxOnlineStreamIsEndpoint"]=wasmExports["fa"];_SherpaOnnxCreateOfflineRecognizer=Module["_SherpaOnnxCreateOfflineRecognizer"]=wasmExports["ga"];_SherpaOnnxOfflineRecognizerSetConfig=Module["_SherpaOnnxOfflineRecognizerSetConfig"]=wasmExports["ha"];_SherpaOnnxDestroyOfflineRecognizer=Module["_SherpaOnnxDestroyOfflineRecognizer"]=wasmExports["ia"];_SherpaOnnxCreateOfflineStream=Module["_SherpaOnnxCreateOfflineStream"]=wasmExports["ja"];_SherpaOnnxDestroyOfflineStream=Module["_SherpaOnnxDestroyOfflineStream"]=wasmExports["ka"];_SherpaOnnxAcceptWaveformOffline=Module["_SherpaOnnxAcceptWaveformOffline"]=wasmExports["la"];_SherpaOnnxOfflineStreamSetOption=Module["_SherpaOnnxOfflineStreamSetOption"]=wasmExports["ma"];_SherpaOnnxOfflineStreamGetOption=Module["_SherpaOnnxOfflineStreamGetOption"]=wasmExports["na"];_SherpaOnnxOfflineStreamHasOption=Module["_SherpaOnnxOfflineStreamHasOption"]=wasmExports["oa"];_SherpaOnnxDecodeOfflineStream=Module["_SherpaOnnxDecodeOfflineStream"]=wasmExports["pa"];_SherpaOnnxDestroyOfflineRecognizerResult=Module["_SherpaOnnxDestroyOfflineRecognizerResult"]=wasmExports["qa"];_SherpaOnnxGetOfflineStreamResultAsJson=Module["_SherpaOnnxGetOfflineStreamResultAsJson"]=wasmExports["ra"];_SherpaOnnxDestroyOfflineStreamResultJson=Module["_SherpaOnnxDestroyOfflineStreamResultJson"]=wasmExports["sa"];_emscripten_builtin_memalign=wasmExports["ta"];_malloc=Module["_malloc"]=wasmExports["ua"];_free=Module["_free"]=wasmExports["va"];__emscripten_stack_restore=wasmExports["wa"];__emscripten_stack_alloc=wasmExports["xa"];_emscripten_stack_get_current=wasmExports["ya"];memory=wasmMemory=wasmExports["O"];__indirect_function_table=wasmExports["__indirect_function_table"]}var wasmImports={p:HaveOffsetConverter,a:___cxa_throw,c:___syscall_fcntl64,I:___syscall_fstat64,z:___syscall_getcwd,A:___syscall_getdents64,N:___syscall_ioctl,E:___syscall_lstat64,B:___syscall_mkdirat,F:___syscall_newfstatat,g:___syscall_openat,y:___syscall_readlinkat,v:___syscall_rmdir,G:___syscall_stat64,x:___syscall_unlinkat,H:__abort_js,s:__gmtime_js,t:__localtime_js,u:__mktime_js,C:__mmap_js,D:__munmap_js,m:__tzset_js,L:_clock_time_get,h:_emscripten_asm_const_int,K:_emscripten_date_now,i:_emscripten_errn,J:_emscripten_get_heap_max,d:_emscripten_get_now,o:_emscripten_pc_get_function,n:_emscripten_resize_heap,r:_emscripten_stack_snapshot,q:_emscripten_stack_unwind_buffer,k:_environ_get,l:_environ_sizes_get,b:_exit,e:_fd_close,j:_fd_read,M:_fd_seek,f:_fd_write,w:_proc_exit};async function run(){preRun();if(runDependencies){await resolveRunDependencies()}var setStatus=Module["setStatus"];if(setStatus){setStatus("Running...");await new Promise(resolve=>setTimeout(resolve,1));setTimeout(setStatus,1,"")}if(ABORT)return;initRuntime();Module["onRuntimeInitialized"]?.();postRun()}var wasmExports;createWasm().then(()=>run());

}

function __vani_run_vad(Module){
var Module=typeof Module!="undefined"?Module:{};var ENVIRONMENT_IS_WEB=!!globalThis.window;var ENVIRONMENT_IS_WORKER=!!globalThis.WorkerGlobalScope;var ENVIRONMENT_IS_NODE=globalThis.process?.versions?.node&&globalThis.process?.type!="renderer";if(!Module["expectedDataFileDownloads"])Module["expectedDataFileDownloads"]=0;Module["expectedDataFileDownloads"]++;(()=>{var isPthread=typeof ENVIRONMENT_IS_PTHREAD!="undefined"&&ENVIRONMENT_IS_PTHREAD;var isWasmWorker=typeof ENVIRONMENT_IS_WASM_WORKER!="undefined"&&ENVIRONMENT_IS_WASM_WORKER;if(isPthread||isWasmWorker)return;var isNode=globalThis.process&&globalThis.process.versions&&globalThis.process.versions.node&&globalThis.process.type!="renderer";async function loadPackage(metadata){var PACKAGE_PATH="";if(typeof window==="object"){PACKAGE_PATH=window["encodeURIComponent"](window.location.pathname.substring(0,window.location.pathname.lastIndexOf("/"))+"/")}else if(typeof process==="undefined"&&typeof location!=="undefined"){PACKAGE_PATH=encodeURIComponent(location.pathname.substring(0,location.pathname.lastIndexOf("/"))+"/")}var PACKAGE_NAME="../../bin/sherpa-onnx-wasm-main-vad.data";var REMOTE_PACKAGE_BASE="sherpa-onnx-wasm-main-vad.data";var REMOTE_PACKAGE_NAME=Module["locateFile"]?Module["locateFile"](REMOTE_PACKAGE_BASE,""):REMOTE_PACKAGE_BASE;var REMOTE_PACKAGE_SIZE=metadata["remote_package_size"];async function fetchRemotePackage(packageName,packageSize){if(isNode){var contents=require("fs").readFileSync(packageName);return new Uint8Array(contents).buffer}if(!Module["dataFileDownloads"])Module["dataFileDownloads"]={};try{var response=await fetch(packageName)}catch(e){throw new Error(`Network Error: ${packageName}`,{e})}if(!response.ok){throw new Error(`${response.status}: ${response.url}`)}const chunks=[];const headers=response.headers;const total=Number(headers.get("Content-Length")||packageSize);let loaded=0;Module["setStatus"]&&Module["setStatus"]("Downloading data...");const reader=response.body.getReader();while(1){var{done,value}=await reader.read();if(done)break;chunks.push(value);loaded+=value.length;Module["dataFileDownloads"][packageName]={loaded,total};let totalLoaded=0;let totalSize=0;for(const download of Object.values(Module["dataFileDownloads"])){totalLoaded+=download.loaded;totalSize+=download.total}Module["setStatus"]&&Module["setStatus"](`Downloading data... (${totalLoaded}/${totalSize})`)}const packageData=new Uint8Array(chunks.map(c=>c.length).reduce((a,b)=>a+b,0));let offset=0;for(const chunk of chunks){packageData.set(chunk,offset);offset+=chunk.length}return packageData.buffer}var fetchPromise;var fetched=Module["getPreloadedPackage"]&&Module["getPreloadedPackage"](REMOTE_PACKAGE_NAME,REMOTE_PACKAGE_SIZE);if(!fetched){fetchPromise=fetchRemotePackage(REMOTE_PACKAGE_NAME,REMOTE_PACKAGE_SIZE)}async function runWithFS(Module){function assert(check,msg){if(!check)throw new Error(msg)}for(var file of metadata["files"]){var name=file["filename"];Module["addRunDependency"](`fp ${name}`)}async function processPackageData(arrayBuffer){assert(arrayBuffer,"Loading data file failed.");assert(arrayBuffer.constructor.name===ArrayBuffer.name,"bad input to processPackageData "+arrayBuffer.constructor.name);var byteArray=new Uint8Array(arrayBuffer);for(var file of metadata["files"]){var name=file["filename"];var data=byteArray.subarray(file["start"],file["end"]);Module["FS_createDataFile"](name,null,data,true,true,true);Module["removeRunDependency"](`fp ${name}`)}Module["removeRunDependency"]("datafile_../../bin/sherpa-onnx-wasm-main-vad.data")}Module["addRunDependency"]("datafile_../../bin/sherpa-onnx-wasm-main-vad.data");if(!Module["preloadResults"])Module["preloadResults"]={};Module["preloadResults"][PACKAGE_NAME]={fromCache:false};if(!fetched){fetched=await fetchPromise}processPackageData(fetched)}if(Module["calledRun"]){runWithFS(Module)}else{if(!Module["preRun"])Module["preRun"]=[];Module["preRun"].push(runWithFS)}}loadPackage({files:[{filename:"/README.md",start:0,end:1076},{filename:"/silero_vad.onnx",start:1076,end:644930}],remote_package_size:644930})})();var arguments_=[];var thisProgram="./this.program";var quit_=(status,toThrow)=>{throw toThrow};var _scriptName=globalThis.document?.currentScript?.src;if(typeof __filename!="undefined"){_scriptName=__filename}else if(ENVIRONMENT_IS_WORKER){_scriptName=self.location.href}var scriptDirectory="";function locateFile(path){if(Module["locateFile"]){return Module["locateFile"](path,scriptDirectory)}return scriptDirectory+path}var readAsync,readBinary;if(ENVIRONMENT_IS_NODE){var fs=require("fs");scriptDirectory=__dirname+"/";readBinary=filename=>{filename=isFileURI(filename)?new URL(filename):filename;var ret=fs.readFileSync(filename);return ret};readAsync=async(filename,binary=true)=>{filename=isFileURI(filename)?new URL(filename):filename;var ret=fs.readFileSync(filename,binary?undefined:"utf8");return ret};if(process.argv.length>1){thisProgram=process.argv[1].replace(/\\/g,"/")}arguments_=process.argv.slice(2);if(typeof module!="undefined"){module["exports"]=Module}quit_=(status,toThrow)=>{process.exitCode=status;throw toThrow}}else if(ENVIRONMENT_IS_WEB||ENVIRONMENT_IS_WORKER){try{scriptDirectory=new URL(".",_scriptName).href}catch{}{if(ENVIRONMENT_IS_WORKER){readBinary=url=>{var xhr=new XMLHttpRequest;xhr.open("GET",url,false);xhr.responseType="arraybuffer";xhr.send(null);return new Uint8Array(xhr.response)}}readAsync=async url=>{if(isFileURI(url)){return new Promise((resolve,reject)=>{var xhr=new XMLHttpRequest;xhr.open("GET",url,true);xhr.responseType="arraybuffer";xhr.onload=()=>{if(xhr.status==200||xhr.status==0&&xhr.response){resolve(xhr.response);return}reject(xhr.status)};xhr.onerror=reject;xhr.send(null)})}var response=await fetch(url,{credentials:"same-origin"});if(response.ok){return response.arrayBuffer()}throw new Error(response.status+" : "+response.url)}}}else{}var out=console.log.bind(console);var err=console.error.bind(console);var wasmBinary;var ABORT=false;var EXITSTATUS;var isFileURI=filename=>filename.startsWith("file://");var HEAP8,HEAPU8,HEAP16,HEAPU16,HEAP32,HEAPU32,HEAPF32,HEAPF64;var HEAP64,HEAPU64;var runtimeInitialized=false;function updateMemoryViews(){var b=wasmMemory.buffer;HEAP8=new Int8Array(b);Module["HEAP16"]=HEAP16=new Int16Array(b);Module["HEAPU8"]=HEAPU8=new Uint8Array(b);HEAPU16=new Uint16Array(b);Module["HEAP32"]=HEAP32=new Int32Array(b);Module["HEAPU32"]=HEAPU32=new Uint32Array(b);Module["HEAPF32"]=HEAPF32=new Float32Array(b);Module["HEAPF64"]=HEAPF64=new Float64Array(b);HEAP64=new BigInt64Array(b);HEAPU64=new BigUint64Array(b)}function preRun(){if(Module["preRun"]){if(typeof Module["preRun"]=="function")Module["preRun"]=[Module["preRun"]];while(Module["preRun"].length){addOnPreRun(Module["preRun"].shift())}}callRuntimeCallbacks(onPreRuns)}function initRuntime(){runtimeInitialized=true;if(!Module["noFSInit"]&&!FS.initialized)FS.init();TTY.init();wasmExports["O"]();FS.ignorePermissions=false}function postRun(){if(Module["postRun"]){if(typeof Module["postRun"]=="function")Module["postRun"]=[Module["postRun"]];while(Module["postRun"].length){addOnPostRun(Module["postRun"].shift())}}callRuntimeCallbacks(onPostRuns)}function abort(what){Module["onAbort"]?.(what);what="Aborted("+what+")";err(what);ABORT=true;what+=". Build with -sASSERTIONS for more info.";var e=new WebAssembly.RuntimeError(what);throw e}var wasmBinaryFile;function findWasmBinary(){return locateFile("sherpa-onnx-wasm-main-vad.wasm")}function getBinarySync(file){if(file==wasmBinaryFile&&wasmBinary){return new Uint8Array(wasmBinary)}if(readBinary){return readBinary(file)}throw"both async and sync fetching of the wasm failed"}async function getWasmBinary(binaryFile){if(!wasmBinary){try{var response=await readAsync(binaryFile);return new Uint8Array(response)}catch{}}return getBinarySync(binaryFile)}async function instantiateArrayBuffer(binaryFile,imports){try{var binary=await getWasmBinary(binaryFile);var instance=await WebAssembly.instantiate(binary,imports);return instance}catch(reason){err(`failed to asynchronously prepare wasm: ${reason}`);abort(reason)}}async function instantiateAsync(binary,binaryFile,imports){if(!binary&&!isFileURI(binaryFile)&&!ENVIRONMENT_IS_NODE){try{var response=fetch(binaryFile,{credentials:"same-origin"});var instantiationResult=await WebAssembly.instantiateStreaming(response,imports);return instantiationResult}catch(reason){err(`wasm streaming compile failed: ${reason}`);err("falling back to ArrayBuffer instantiation")}}return instantiateArrayBuffer(binaryFile,imports)}function getWasmImports(){var imports={a:wasmImports};return imports}async function createWasm(){function receiveInstance(instance,module){wasmExports=instance.exports;assignWasmExports(wasmExports);updateMemoryViews();removeRunDependency("wasm-instantiate");return wasmExports}addRunDependency("wasm-instantiate");function receiveInstantiationResult(result){return receiveInstance(result["instance"])}var info=getWasmImports();if(Module["instantiateWasm"]){return new Promise((resolve,reject)=>{Module["instantiateWasm"](info,(inst,mod)=>{resolve(receiveInstance(inst,mod))})})}wasmBinaryFile??=findWasmBinary();var result=await instantiateAsync(wasmBinary,wasmBinaryFile,info);var exports=receiveInstantiationResult(result);return exports}class ExitStatus{name="ExitStatus";constructor(status){this.message=`Program terminated with exit(${status})`;this.status=status}}var callRuntimeCallbacks=callbacks=>{while(callbacks.length>0){callbacks.shift()(Module)}};var onPostRuns=[];var addOnPostRun=cb=>onPostRuns.push(cb);var onPreRuns=[];var addOnPreRun=cb=>onPreRuns.push(cb);var runDependencies=0;var dependenciesFulfilled=null;var removeRunDependency=id=>{runDependencies--;Module["monitorRunDependencies"]?.(runDependencies);if(runDependencies==0){if(dependenciesFulfilled){var callback=dependenciesFulfilled;dependenciesFulfilled=null;callback()}}};var addRunDependency=id=>{runDependencies++;Module["monitorRunDependencies"]?.(runDependencies)};function getValue(ptr,type="i8"){if(type.endsWith("*"))type="*";switch(type){case"i1":return HEAP8[ptr];case"i8":return HEAP8[ptr];case"i16":return HEAP16[ptr>>1];case"i32":return HEAP32[ptr>>2];case"i64":return HEAP64[ptr>>3];case"float":return HEAPF32[ptr>>2];case"double":return HEAPF64[ptr>>3];case"*":return HEAPU32[ptr>>2];default:abort(`invalid type for getValue: ${type}`)}}var noExitRuntime=true;function setValue(ptr,value,type="i8"){if(type.endsWith("*"))type="*";switch(type){case"i1":HEAP8[ptr]=value;break;case"i8":HEAP8[ptr]=value;break;case"i16":HEAP16[ptr>>1]=value;break;case"i32":HEAP32[ptr>>2]=value;break;case"i64":HEAP64[ptr>>3]=BigInt(value);break;case"float":HEAPF32[ptr>>2]=value;break;case"double":HEAPF64[ptr>>3]=value;break;case"*":HEAPU32[ptr>>2]=value;break;default:abort(`invalid type for setValue: ${type}`)}}var stackRestore=val=>__emscripten_stack_restore(val);var stackSave=()=>_emscripten_stack_get_current();class ExceptionInfo{constructor(excPtr){this.excPtr=excPtr;this.ptr=excPtr-24}set_type(type){HEAPU32[this.ptr+4>>2]=type}get_type(){return HEAPU32[this.ptr+4>>2]}set_destructor(destructor){HEAPU32[this.ptr+8>>2]=destructor}get_destructor(){return HEAPU32[this.ptr+8>>2]}set_caught(caught){caught=caught?1:0;HEAP8[this.ptr+12]=caught}get_caught(){return HEAP8[this.ptr+12]!=0}set_rethrown(rethrown){rethrown=rethrown?1:0;HEAP8[this.ptr+13]=rethrown}get_rethrown(){return HEAP8[this.ptr+13]!=0}init(type,destructor){this.set_adjusted_ptr(0);this.set_type(type);this.set_destructor(destructor)}set_adjusted_ptr(adjustedPtr){HEAPU32[this.ptr+16>>2]=adjustedPtr}get_adjusted_ptr(){return HEAPU32[this.ptr+16>>2]}}var exceptionLast=0;var uncaughtExceptionCount=0;var ___cxa_throw=(ptr,type,destructor)=>{var info=new ExceptionInfo(ptr);info.init(type,destructor);exceptionLast=ptr;uncaughtExceptionCount++;throw exceptionLast};var syscallGetVarargI=()=>{var ret=HEAP32[+SYSCALLS.varargs>>2];SYSCALLS.varargs+=4;return ret};var syscallGetVarargP=syscallGetVarargI;var PATH={isAbs:path=>path.charAt(0)==="/",splitPath:filename=>{var splitPathRe=/^(\/?|)([\s\S]*?)((?:\.{1,2}|[^\/]+?|)(\.[^.\/]*|))(?:[\/]*)$/;return splitPathRe.exec(filename).slice(1)},normalizeArray:(parts,allowAboveRoot)=>{var up=0;for(var i=parts.length-1;i>=0;i--){var last=parts[i];if(last==="."){parts.splice(i,1)}else if(last===".."){parts.splice(i,1);up++}else if(up){parts.splice(i,1);up--}}if(allowAboveRoot){for(;up;up--){parts.unshift("..")}}return parts},normalize:path=>{var isAbsolute=PATH.isAbs(path),trailingSlash=path.slice(-1)==="/";path=PATH.normalizeArray(path.split("/").filter(p=>!!p),!isAbsolute).join("/");if(!path&&!isAbsolute){path="."}if(path&&trailingSlash){path+="/"}return(isAbsolute?"/":"")+path},dirname:path=>{var result=PATH.splitPath(path),root=result[0],dir=result[1];if(!root&&!dir){return"."}if(dir){dir=dir.slice(0,-1)}return root+dir},basename:path=>path&&path.match(/([^\/]+|\/)\/*$/)[1],join:(...paths)=>PATH.normalize(paths.join("/")),join2:(l,r)=>PATH.normalize(l+"/"+r)};var initRandomFill=()=>{if(ENVIRONMENT_IS_NODE){var nodeCrypto=require("crypto");return view=>nodeCrypto.randomFillSync(view)}return view=>crypto.getRandomValues(view)};var randomFill=view=>{(randomFill=initRandomFill())(view)};var PATH_FS={resolve:(...args)=>{var resolvedPath="",resolvedAbsolute=false;for(var i=args.length-1;i>=-1&&!resolvedAbsolute;i--){var path=i>=0?args[i]:FS.cwd();if(typeof path!="string"){throw new TypeError("Arguments to path.resolve must be strings")}else if(!path){return""}resolvedPath=path+"/"+resolvedPath;resolvedAbsolute=PATH.isAbs(path)}resolvedPath=PATH.normalizeArray(resolvedPath.split("/").filter(p=>!!p),!resolvedAbsolute).join("/");return(resolvedAbsolute?"/":"")+resolvedPath||"."},relative:(from,to)=>{from=PATH_FS.resolve(from).slice(1);to=PATH_FS.resolve(to).slice(1);function trim(arr){var start=0;for(;start<arr.length;start++){if(arr[start]!=="")break}var end=arr.length-1;for(;end>=0;end--){if(arr[end]!=="")break}if(start>end)return[];return arr.slice(start,end-start+1)}var fromParts=trim(from.split("/"));var toParts=trim(to.split("/"));var length=Math.min(fromParts.length,toParts.length);var samePartsLength=length;for(var i=0;i<length;i++){if(fromParts[i]!==toParts[i]){samePartsLength=i;break}}var outputParts=[];for(var i=samePartsLength;i<fromParts.length;i++){outputParts.push("..")}outputParts=outputParts.concat(toParts.slice(samePartsLength));return outputParts.join("/")}};var UTF8Decoder=globalThis.TextDecoder&&new TextDecoder;var findStringEnd=(heapOrArray,idx,maxBytesToRead,ignoreNul)=>{var maxIdx=idx+maxBytesToRead;if(ignoreNul)return maxIdx;while(heapOrArray[idx]&&!(idx>=maxIdx))++idx;return idx};var UTF8ArrayToString=(heapOrArray,idx=0,maxBytesToRead,ignoreNul)=>{var endPtr=findStringEnd(heapOrArray,idx,maxBytesToRead,ignoreNul);if(endPtr-idx>16&&heapOrArray.buffer&&UTF8Decoder){return UTF8Decoder.decode(heapOrArray.subarray(idx,endPtr))}var str="";while(idx<endPtr){var u0=heapOrArray[idx++];if(!(u0&128)){str+=String.fromCharCode(u0);continue}var u1=heapOrArray[idx++]&63;if((u0&224)==192){str+=String.fromCharCode((u0&31)<<6|u1);continue}var u2=heapOrArray[idx++]&63;if((u0&240)==224){u0=(u0&15)<<12|u1<<6|u2}else{u0=(u0&7)<<18|u1<<12|u2<<6|heapOrArray[idx++]&63}if(u0<65536){str+=String.fromCharCode(u0)}else{var ch=u0-65536;str+=String.fromCharCode(55296|ch>>10,56320|ch&1023)}}return str};var FS_stdin_getChar_buffer=[];var lengthBytesUTF8=str=>{var len=0;for(var i=0;i<str.length;++i){var c=str.charCodeAt(i);if(c<=127){len++}else if(c<=2047){len+=2}else if(c>=55296&&c<=57343){len+=4;++i}else{len+=3}}return len};var stringToUTF8Array=(str,heap,outIdx,maxBytesToWrite)=>{if(!(maxBytesToWrite>0))return 0;var startIdx=outIdx;var endIdx=outIdx+maxBytesToWrite-1;for(var i=0;i<str.length;++i){var u=str.codePointAt(i);if(u<=127){if(outIdx>=endIdx)break;heap[outIdx++]=u}else if(u<=2047){if(outIdx+1>=endIdx)break;heap[outIdx++]=192|u>>6;heap[outIdx++]=128|u&63}else if(u<=65535){if(outIdx+2>=endIdx)break;heap[outIdx++]=224|u>>12;heap[outIdx++]=128|u>>6&63;heap[outIdx++]=128|u&63}else{if(outIdx+3>=endIdx)break;heap[outIdx++]=240|u>>18;heap[outIdx++]=128|u>>12&63;heap[outIdx++]=128|u>>6&63;heap[outIdx++]=128|u&63;i++}}heap[outIdx]=0;return outIdx-startIdx};var intArrayFromString=(stringy,dontAddNull,length)=>{var len=length>0?length:lengthBytesUTF8(stringy)+1;var u8array=new Array(len);var numBytesWritten=stringToUTF8Array(stringy,u8array,0,u8array.length);if(dontAddNull)u8array.length=numBytesWritten;return u8array};var FS_stdin_getChar=()=>{if(!FS_stdin_getChar_buffer.length){var result=null;if(ENVIRONMENT_IS_NODE){var BUFSIZE=256;var buf=Buffer.alloc(BUFSIZE);var bytesRead=0;var fd=process.stdin.fd;try{bytesRead=fs.readSync(fd,buf,0,BUFSIZE)}catch(e){if(e.toString().includes("EOF"))bytesRead=0;else throw e}if(bytesRead>0){result=buf.slice(0,bytesRead).toString("utf-8")}}else if(globalThis.window?.prompt){result=window.prompt("Input: ");if(result!==null){result+="\n"}}else{}if(!result){return null}FS_stdin_getChar_buffer=intArrayFromString(result,true)}return FS_stdin_getChar_buffer.shift()};var TTY={ttys:[],init(){},shutdown(){},register(dev,ops){TTY.ttys[dev]={input:[],output:[],ops};FS.registerDevice(dev,TTY.stream_ops)},stream_ops:{open(stream){var tty=TTY.ttys[stream.node.rdev];if(!tty){throw new FS.ErrnoError(43)}stream.tty=tty;stream.seekable=false},close(stream){stream.tty.ops.fsync(stream.tty)},fsync(stream){stream.tty.ops.fsync(stream.tty)},read(stream,buffer,offset,length,pos){if(!stream.tty||!stream.tty.ops.get_char){throw new FS.ErrnoError(60)}var bytesRead=0;for(var i=0;i<length;i++){var result;try{result=stream.tty.ops.get_char(stream.tty)}catch(e){throw new FS.ErrnoError(29)}if(result===undefined&&bytesRead===0){throw new FS.ErrnoError(6)}if(result===null||result===undefined)break;bytesRead++;buffer[offset+i]=result}if(bytesRead){stream.node.atime=Date.now()}return bytesRead},write(stream,buffer,offset,length,pos){if(!stream.tty||!stream.tty.ops.put_char){throw new FS.ErrnoError(60)}try{for(var i=0;i<length;i++){stream.tty.ops.put_char(stream.tty,buffer[offset+i])}}catch(e){throw new FS.ErrnoError(29)}if(length){stream.node.mtime=stream.node.ctime=Date.now()}return i}},default_tty_ops:{get_char(tty){return FS_stdin_getChar()},put_char(tty,val){if(val===null||val===10){out(UTF8ArrayToString(tty.output));tty.output=[]}else{if(val!=0)tty.output.push(val)}},fsync(tty){if(tty.output?.length>0){out(UTF8ArrayToString(tty.output));tty.output=[]}},ioctl_tcgets(tty){return{c_iflag:25856,c_oflag:5,c_cflag:191,c_lflag:35387,c_cc:[3,28,127,21,4,0,1,0,17,19,26,0,18,15,23,22,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]}},ioctl_tcsets(tty,optional_actions,data){return 0},ioctl_tiocgwinsz(tty){return[24,80]}},default_tty1_ops:{put_char(tty,val){if(val===null||val===10){err(UTF8ArrayToString(tty.output));tty.output=[]}else{if(val!=0)tty.output.push(val)}},fsync(tty){if(tty.output?.length>0){err(UTF8ArrayToString(tty.output));tty.output=[]}}}};var zeroMemory=(ptr,size)=>HEAPU8.fill(0,ptr,ptr+size);var alignMemory=(size,alignment)=>Math.ceil(size/alignment)*alignment;var mmapAlloc=size=>{size=alignMemory(size,65536);var ptr=_emscripten_builtin_memalign(65536,size);if(ptr)zeroMemory(ptr,size);return ptr};var MEMFS={ops_table:null,mount(mount){return MEMFS.createNode(null,"/",16895,0)},createNode(parent,name,mode,dev){if(FS.isBlkdev(mode)||FS.isFIFO(mode)){throw new FS.ErrnoError(63)}MEMFS.ops_table||={dir:{node:{getattr:MEMFS.node_ops.getattr,setattr:MEMFS.node_ops.setattr,lookup:MEMFS.node_ops.lookup,mknod:MEMFS.node_ops.mknod,rename:MEMFS.node_ops.rename,unlink:MEMFS.node_ops.unlink,rmdir:MEMFS.node_ops.rmdir,readdir:MEMFS.node_ops.readdir,symlink:MEMFS.node_ops.symlink},stream:{llseek:MEMFS.stream_ops.llseek}},file:{node:{getattr:MEMFS.node_ops.getattr,setattr:MEMFS.node_ops.setattr},stream:{llseek:MEMFS.stream_ops.llseek,read:MEMFS.stream_ops.read,write:MEMFS.stream_ops.write,mmap:MEMFS.stream_ops.mmap,msync:MEMFS.stream_ops.msync}},link:{node:{getattr:MEMFS.node_ops.getattr,setattr:MEMFS.node_ops.setattr,readlink:MEMFS.node_ops.readlink},stream:{}},chrdev:{node:{getattr:MEMFS.node_ops.getattr,setattr:MEMFS.node_ops.setattr},stream:FS.chrdev_stream_ops}};var node=FS.createNode(parent,name,mode,dev);if(FS.isDir(node.mode)){node.node_ops=MEMFS.ops_table.dir.node;node.stream_ops=MEMFS.ops_table.dir.stream;node.contents={}}else if(FS.isFile(node.mode)){node.node_ops=MEMFS.ops_table.file.node;node.stream_ops=MEMFS.ops_table.file.stream;node.usedBytes=0;node.contents=null}else if(FS.isLink(node.mode)){node.node_ops=MEMFS.ops_table.link.node;node.stream_ops=MEMFS.ops_table.link.stream}else if(FS.isChrdev(node.mode)){node.node_ops=MEMFS.ops_table.chrdev.node;node.stream_ops=MEMFS.ops_table.chrdev.stream}node.atime=node.mtime=node.ctime=Date.now();if(parent){parent.contents[name]=node;parent.atime=parent.mtime=parent.ctime=node.atime}return node},getFileDataAsTypedArray(node){if(!node.contents)return new Uint8Array(0);if(node.contents.subarray)return node.contents.subarray(0,node.usedBytes);return new Uint8Array(node.contents)},expandFileStorage(node,newCapacity){var prevCapacity=node.contents?node.contents.length:0;if(prevCapacity>=newCapacity)return;var CAPACITY_DOUBLING_MAX=1024*1024;newCapacity=Math.max(newCapacity,prevCapacity*(prevCapacity<CAPACITY_DOUBLING_MAX?2:1.125)>>>0);if(prevCapacity!=0)newCapacity=Math.max(newCapacity,256);var oldContents=node.contents;node.contents=new Uint8Array(newCapacity);if(node.usedBytes>0)node.contents.set(oldContents.subarray(0,node.usedBytes),0)},resizeFileStorage(node,newSize){if(node.usedBytes==newSize)return;if(newSize==0){node.contents=null;node.usedBytes=0}else{var oldContents=node.contents;node.contents=new Uint8Array(newSize);if(oldContents){node.contents.set(oldContents.subarray(0,Math.min(newSize,node.usedBytes)))}node.usedBytes=newSize}},node_ops:{getattr(node){var attr={};attr.dev=FS.isChrdev(node.mode)?node.id:1;attr.ino=node.id;attr.mode=node.mode;attr.nlink=1;attr.uid=0;attr.gid=0;attr.rdev=node.rdev;if(FS.isDir(node.mode)){attr.size=4096}else if(FS.isFile(node.mode)){attr.size=node.usedBytes}else if(FS.isLink(node.mode)){attr.size=node.link.length}else{attr.size=0}attr.atime=new Date(node.atime);attr.mtime=new Date(node.mtime);attr.ctime=new Date(node.ctime);attr.blksize=4096;attr.blocks=Math.ceil(attr.size/attr.blksize);return attr},setattr(node,attr){for(const key of["mode","atime","mtime","ctime"]){if(attr[key]!=null){node[key]=attr[key]}}if(attr.size!==undefined){MEMFS.resizeFileStorage(node,attr.size)}},lookup(parent,name){if(!MEMFS.doesNotExistError){MEMFS.doesNotExistError=new FS.ErrnoError(44);MEMFS.doesNotExistError.stack="<generic error, no stack>"}throw MEMFS.doesNotExistError},mknod(parent,name,mode,dev){return MEMFS.createNode(parent,name,mode,dev)},rename(old_node,new_dir,new_name){var new_node;try{new_node=FS.lookupNode(new_dir,new_name)}catch(e){}if(new_node){if(FS.isDir(old_node.mode)){for(var i in new_node.contents){throw new FS.ErrnoError(55)}}FS.hashRemoveNode(new_node)}delete old_node.parent.contents[old_node.name];new_dir.contents[new_name]=old_node;old_node.name=new_name;new_dir.ctime=new_dir.mtime=old_node.parent.ctime=old_node.parent.mtime=Date.now()},unlink(parent,name){delete parent.contents[name];parent.ctime=parent.mtime=Date.now()},rmdir(parent,name){var node=FS.lookupNode(parent,name);for(var i in node.contents){throw new FS.ErrnoError(55)}delete parent.contents[name];parent.ctime=parent.mtime=Date.now()},readdir(node){return[".","..",...Object.keys(node.contents)]},symlink(parent,newname,oldpath){var node=MEMFS.createNode(parent,newname,511|40960,0);node.link=oldpath;return node},readlink(node){if(!FS.isLink(node.mode)){throw new FS.ErrnoError(28)}return node.link}},stream_ops:{read(stream,buffer,offset,length,position){var contents=stream.node.contents;if(position>=stream.node.usedBytes)return 0;var size=Math.min(stream.node.usedBytes-position,length);if(size>8&&contents.subarray){buffer.set(contents.subarray(position,position+size),offset)}else{for(var i=0;i<size;i++)buffer[offset+i]=contents[position+i]}return size},write(stream,buffer,offset,length,position,canOwn){if(buffer.buffer===HEAP8.buffer){canOwn=false}if(!length)return 0;var node=stream.node;node.mtime=node.ctime=Date.now();if(buffer.subarray&&(!node.contents||node.contents.subarray)){if(canOwn){node.contents=buffer.subarray(offset,offset+length);node.usedBytes=length;return length}else if(node.usedBytes===0&&position===0){node.contents=buffer.slice(offset,offset+length);node.usedBytes=length;return length}else if(position+length<=node.usedBytes){node.contents.set(buffer.subarray(offset,offset+length),position);return length}}MEMFS.expandFileStorage(node,position+length);if(node.contents.subarray&&buffer.subarray){node.contents.set(buffer.subarray(offset,offset+length),position)}else{for(var i=0;i<length;i++){node.contents[position+i]=buffer[offset+i]}}node.usedBytes=Math.max(node.usedBytes,position+length);return length},llseek(stream,offset,whence){var position=offset;if(whence===1){position+=stream.position}else if(whence===2){if(FS.isFile(stream.node.mode)){position+=stream.node.usedBytes}}if(position<0){throw new FS.ErrnoError(28)}return position},mmap(stream,length,position,prot,flags){if(!FS.isFile(stream.node.mode)){throw new FS.ErrnoError(43)}var ptr;var allocated;var contents=stream.node.contents;if(!(flags&2)&&contents&&contents.buffer===HEAP8.buffer){allocated=false;ptr=contents.byteOffset}else{allocated=true;ptr=mmapAlloc(length);if(!ptr){throw new FS.ErrnoError(48)}if(contents){if(position>0||position+length<contents.length){if(contents.subarray){contents=contents.subarray(position,position+length)}else{contents=Array.prototype.slice.call(contents,position,position+length)}}HEAP8.set(contents,ptr)}}return{ptr,allocated}},msync(stream,buffer,offset,length,mmapFlags){MEMFS.stream_ops.write(stream,buffer,0,length,offset,false);return 0}}};var FS_modeStringToFlags=str=>{var flagModes={r:0,"r+":2,w:512|64|1,"w+":512|64|2,a:1024|64|1,"a+":1024|64|2};var flags=flagModes[str];if(typeof flags=="undefined"){throw new Error(`Unknown file open mode: ${str}`)}return flags};var FS_getMode=(canRead,canWrite)=>{var mode=0;if(canRead)mode|=292|73;if(canWrite)mode|=146;return mode};var asyncLoad=async url=>{var arrayBuffer=await readAsync(url);return new Uint8Array(arrayBuffer)};var FS_createDataFile=(...args)=>FS.createDataFile(...args);var getUniqueRunDependency=id=>id;var preloadPlugins=[];var FS_handledByPreloadPlugin=async(byteArray,fullname)=>{if(typeof Browser!="undefined")Browser.init();for(var plugin of preloadPlugins){if(plugin["canHandle"](fullname)){return plugin["handle"](byteArray,fullname)}}return byteArray};var FS_preloadFile=async(parent,name,url,canRead,canWrite,dontCreateFile,canOwn,preFinish)=>{var fullname=name?PATH_FS.resolve(PATH.join2(parent,name)):parent;var dep=getUniqueRunDependency(`cp ${fullname}`);addRunDependency(dep);try{var byteArray=url;if(typeof url=="string"){byteArray=await asyncLoad(url)}byteArray=await FS_handledByPreloadPlugin(byteArray,fullname);preFinish?.();if(!dontCreateFile){FS_createDataFile(parent,name,byteArray,canRead,canWrite,canOwn)}}finally{removeRunDependency(dep)}};var FS_createPreloadedFile=(parent,name,url,canRead,canWrite,onload,onerror,dontCreateFile,canOwn,preFinish)=>{FS_preloadFile(parent,name,url,canRead,canWrite,dontCreateFile,canOwn,preFinish).then(onload).catch(onerror)};var FS={root:null,mounts:[],devices:{},streams:[],nextInode:1,nameTable:null,currentPath:"/",initialized:false,ignorePermissions:true,filesystems:null,syncFSRequests:0,readFiles:{},ErrnoError:class{name="ErrnoError";constructor(errno){this.errno=errno}},FSStream:class{shared={};get object(){return this.node}set object(val){this.node=val}get isRead(){return(this.flags&2097155)!==1}get isWrite(){return(this.flags&2097155)!==0}get isAppend(){return this.flags&1024}get flags(){return this.shared.flags}set flags(val){this.shared.flags=val}get position(){return this.shared.position}set position(val){this.shared.position=val}},FSNode:class{node_ops={};stream_ops={};readMode=292|73;writeMode=146;mounted=null;constructor(parent,name,mode,rdev){if(!parent){parent=this}this.parent=parent;this.mount=parent.mount;this.id=FS.nextInode++;this.name=name;this.mode=mode;this.rdev=rdev;this.atime=this.mtime=this.ctime=Date.now()}get read(){return(this.mode&this.readMode)===this.readMode}set read(val){val?this.mode|=this.readMode:this.mode&=~this.readMode}get write(){return(this.mode&this.writeMode)===this.writeMode}set write(val){val?this.mode|=this.writeMode:this.mode&=~this.writeMode}get isFolder(){return FS.isDir(this.mode)}get isDevice(){return FS.isChrdev(this.mode)}},lookupPath(path,opts={}){if(!path){throw new FS.ErrnoError(44)}opts.follow_mount??=true;if(!PATH.isAbs(path)){path=FS.cwd()+"/"+path}linkloop:for(var nlinks=0;nlinks<40;nlinks++){var parts=path.split("/").filter(p=>!!p);var current=FS.root;var current_path="/";for(var i=0;i<parts.length;i++){var islast=i===parts.length-1;if(islast&&opts.parent){break}if(parts[i]==="."){continue}if(parts[i]===".."){current_path=PATH.dirname(current_path);if(FS.isRoot(current)){path=current_path+"/"+parts.slice(i+1).join("/");nlinks--;continue linkloop}else{current=current.parent}continue}current_path=PATH.join2(current_path,parts[i]);try{current=FS.lookupNode(current,parts[i])}catch(e){if(e?.errno===44&&islast&&opts.noent_okay){return{path:current_path}}throw e}if(FS.isMountpoint(current)&&(!islast||opts.follow_mount)){current=current.mounted.root}if(FS.isLink(current.mode)&&(!islast||opts.follow)){if(!current.node_ops.readlink){throw new FS.ErrnoError(52)}var link=current.node_ops.readlink(current);if(!PATH.isAbs(link)){link=PATH.dirname(current_path)+"/"+link}path=link+"/"+parts.slice(i+1).join("/");continue linkloop}}return{path:current_path,node:current}}throw new FS.ErrnoError(32)},getPath(node){var path;while(true){if(FS.isRoot(node)){var mount=node.mount.mountpoint;if(!path)return mount;return mount[mount.length-1]!=="/"?`${mount}/${path}`:mount+path}path=path?`${node.name}/${path}`:node.name;node=node.parent}},hashName(parentid,name){var hash=0;for(var i=0;i<name.length;i++){hash=(hash<<5)-hash+name.charCodeAt(i)|0}return(parentid+hash>>>0)%FS.nameTable.length},hashAddNode(node){var hash=FS.hashName(node.parent.id,node.name);node.name_next=FS.nameTable[hash];FS.nameTable[hash]=node},hashRemoveNode(node){var hash=FS.hashName(node.parent.id,node.name);if(FS.nameTable[hash]===node){FS.nameTable[hash]=node.name_next}else{var current=FS.nameTable[hash];while(current){if(current.name_next===node){current.name_next=node.name_next;break}current=current.name_next}}},lookupNode(parent,name){var errCode=FS.mayLookup(parent);if(errCode){throw new FS.ErrnoError(errCode)}var hash=FS.hashName(parent.id,name);for(var node=FS.nameTable[hash];node;node=node.name_next){var nodeName=node.name;if(node.parent.id===parent.id&&nodeName===name){return node}}return FS.lookup(parent,name)},createNode(parent,name,mode,rdev){var node=new FS.FSNode(parent,name,mode,rdev);FS.hashAddNode(node);return node},destroyNode(node){FS.hashRemoveNode(node)},isRoot(node){return node===node.parent},isMountpoint(node){return!!node.mounted},isFile(mode){return(mode&61440)===32768},isDir(mode){return(mode&61440)===16384},isLink(mode){return(mode&61440)===40960},isChrdev(mode){return(mode&61440)===8192},isBlkdev(mode){return(mode&61440)===24576},isFIFO(mode){return(mode&61440)===4096},isSocket(mode){return(mode&49152)===49152},flagsToPermissionString(flag){var perms=["r","w","rw"][flag&3];if(flag&512){perms+="w"}return perms},nodePermissions(node,perms){if(FS.ignorePermissions){return 0}if(perms.includes("r")&&!(node.mode&292)){return 2}else if(perms.includes("w")&&!(node.mode&146)){return 2}else if(perms.includes("x")&&!(node.mode&73)){return 2}return 0},mayLookup(dir){if(!FS.isDir(dir.mode))return 54;var errCode=FS.nodePermissions(dir,"x");if(errCode)return errCode;if(!dir.node_ops.lookup)return 2;return 0},mayCreate(dir,name){if(!FS.isDir(dir.mode)){return 54}try{var node=FS.lookupNode(dir,name);return 20}catch(e){}return FS.nodePermissions(dir,"wx")},mayDelete(dir,name,isdir){var node;try{node=FS.lookupNode(dir,name)}catch(e){return e.errno}var errCode=FS.nodePermissions(dir,"wx");if(errCode){return errCode}if(isdir){if(!FS.isDir(node.mode)){return 54}if(FS.isRoot(node)||FS.getPath(node)===FS.cwd()){return 10}}else{if(FS.isDir(node.mode)){return 31}}return 0},mayOpen(node,flags){if(!node){return 44}if(FS.isLink(node.mode)){return 32}else if(FS.isDir(node.mode)){if(FS.flagsToPermissionString(flags)!=="r"||flags&(512|64)){return 31}}return FS.nodePermissions(node,FS.flagsToPermissionString(flags))},checkOpExists(op,err){if(!op){throw new FS.ErrnoError(err)}return op},MAX_OPEN_FDS:4096,nextfd(){for(var fd=0;fd<=FS.MAX_OPEN_FDS;fd++){if(!FS.streams[fd]){return fd}}throw new FS.ErrnoError(33)},getStreamChecked(fd){var stream=FS.getStream(fd);if(!stream){throw new FS.ErrnoError(8)}return stream},getStream:fd=>FS.streams[fd],createStream(stream,fd=-1){stream=Object.assign(new FS.FSStream,stream);if(fd==-1){fd=FS.nextfd()}stream.fd=fd;FS.streams[fd]=stream;return stream},closeStream(fd){FS.streams[fd]=null},dupStream(origStream,fd=-1){var stream=FS.createStream(origStream,fd);stream.stream_ops?.dup?.(stream);return stream},doSetAttr(stream,node,attr){var setattr=stream?.stream_ops.setattr;var arg=setattr?stream:node;setattr??=node.node_ops.setattr;FS.checkOpExists(setattr,63);setattr(arg,attr)},chrdev_stream_ops:{open(stream){var device=FS.getDevice(stream.node.rdev);stream.stream_ops=device.stream_ops;stream.stream_ops.open?.(stream)},llseek(){throw new FS.ErrnoError(70)}},major:dev=>dev>>8,minor:dev=>dev&255,makedev:(ma,mi)=>ma<<8|mi,registerDevice(dev,ops){FS.devices[dev]={stream_ops:ops}},getDevice:dev=>FS.devices[dev],getMounts(mount){var mounts=[];var check=[mount];while(check.length){var m=check.pop();mounts.push(m);check.push(...m.mounts)}return mounts},syncfs(populate,callback){if(typeof populate=="function"){callback=populate;populate=false}FS.syncFSRequests++;if(FS.syncFSRequests>1){err(`warning: ${FS.syncFSRequests} FS.syncfs operations in flight at once, probably just doing extra work`)}var mounts=FS.getMounts(FS.root.mount);var completed=0;function doCallback(errCode){FS.syncFSRequests--;return callback(errCode)}function done(errCode){if(errCode){if(!done.errored){done.errored=true;return doCallback(errCode)}return}if(++completed>=mounts.length){doCallback(null)}}for(var mount of mounts){if(mount.type.syncfs){mount.type.syncfs(mount,populate,done)}else{done(null)}}},mount(type,opts,mountpoint){var root=mountpoint==="/";var pseudo=!mountpoint;var node;if(root&&FS.root){throw new FS.ErrnoError(10)}else if(!root&&!pseudo){var lookup=FS.lookupPath(mountpoint,{follow_mount:false});mountpoint=lookup.path;node=lookup.node;if(FS.isMountpoint(node)){throw new FS.ErrnoError(10)}if(!FS.isDir(node.mode)){throw new FS.ErrnoError(54)}}var mount={type,opts,mountpoint,mounts:[]};var mountRoot=type.mount(mount);mountRoot.mount=mount;mount.root=mountRoot;if(root){FS.root=mountRoot}else if(node){node.mounted=mount;if(node.mount){node.mount.mounts.push(mount)}}return mountRoot},unmount(mountpoint){var lookup=FS.lookupPath(mountpoint,{follow_mount:false});if(!FS.isMountpoint(lookup.node)){throw new FS.ErrnoError(28)}var node=lookup.node;var mount=node.mounted;var mounts=FS.getMounts(mount);for(var[hash,current]of Object.entries(FS.nameTable)){while(current){var next=current.name_next;if(mounts.includes(current.mount)){FS.destroyNode(current)}current=next}}node.mounted=null;var idx=node.mount.mounts.indexOf(mount);node.mount.mounts.splice(idx,1)},lookup(parent,name){return parent.node_ops.lookup(parent,name)},mknod(path,mode,dev){var lookup=FS.lookupPath(path,{parent:true});var parent=lookup.node;var name=PATH.basename(path);if(!name){throw new FS.ErrnoError(28)}if(name==="."||name===".."){throw new FS.ErrnoError(20)}var errCode=FS.mayCreate(parent,name);if(errCode){throw new FS.ErrnoError(errCode)}if(!parent.node_ops.mknod){throw new FS.ErrnoError(63)}return parent.node_ops.mknod(parent,name,mode,dev)},statfs(path){return FS.statfsNode(FS.lookupPath(path,{follow:true}).node)},statfsStream(stream){return FS.statfsNode(stream.node)},statfsNode(node){var rtn={bsize:4096,frsize:4096,blocks:1e6,bfree:5e5,bavail:5e5,files:FS.nextInode,ffree:FS.nextInode-1,fsid:42,flags:2,namelen:255};if(node.node_ops.statfs){Object.assign(rtn,node.node_ops.statfs(node.mount.opts.root))}return rtn},create(path,mode=438){mode&=4095;mode|=32768;return FS.mknod(path,mode,0)},mkdir(path,mode=511){mode&=511|512;mode|=16384;return FS.mknod(path,mode,0)},mkdirTree(path,mode){var dirs=path.split("/");var d="";for(var dir of dirs){if(!dir)continue;if(d||PATH.isAbs(path))d+="/";d+=dir;try{FS.mkdir(d,mode)}catch(e){if(e.errno!=20)throw e}}},mkdev(path,mode,dev){if(typeof dev=="undefined"){dev=mode;mode=438}mode|=8192;return FS.mknod(path,mode,dev)},symlink(oldpath,newpath){if(!PATH_FS.resolve(oldpath)){throw new FS.ErrnoError(44)}var lookup=FS.lookupPath(newpath,{parent:true});var parent=lookup.node;if(!parent){throw new FS.ErrnoError(44)}var newname=PATH.basename(newpath);var errCode=FS.mayCreate(parent,newname);if(errCode){throw new FS.ErrnoError(errCode)}if(!parent.node_ops.symlink){throw new FS.ErrnoError(63)}return parent.node_ops.symlink(parent,newname,oldpath)},rename(old_path,new_path){var old_dirname=PATH.dirname(old_path);var new_dirname=PATH.dirname(new_path);var old_name=PATH.basename(old_path);var new_name=PATH.basename(new_path);var lookup,old_dir,new_dir;lookup=FS.lookupPath(old_path,{parent:true});old_dir=lookup.node;lookup=FS.lookupPath(new_path,{parent:true});new_dir=lookup.node;if(!old_dir||!new_dir)throw new FS.ErrnoError(44);if(old_dir.mount!==new_dir.mount){throw new FS.ErrnoError(75)}var old_node=FS.lookupNode(old_dir,old_name);var relative=PATH_FS.relative(old_path,new_dirname);if(relative.charAt(0)!=="."){throw new FS.ErrnoError(28)}relative=PATH_FS.relative(new_path,old_dirname);if(relative.charAt(0)!=="."){throw new FS.ErrnoError(55)}var new_node;try{new_node=FS.lookupNode(new_dir,new_name)}catch(e){}if(old_node===new_node){return}var isdir=FS.isDir(old_node.mode);var errCode=FS.mayDelete(old_dir,old_name,isdir);if(errCode){throw new FS.ErrnoError(errCode)}errCode=new_node?FS.mayDelete(new_dir,new_name,isdir):FS.mayCreate(new_dir,new_name);if(errCode){throw new FS.ErrnoError(errCode)}if(!old_dir.node_ops.rename){throw new FS.ErrnoError(63)}if(FS.isMountpoint(old_node)||new_node&&FS.isMountpoint(new_node)){throw new FS.ErrnoError(10)}if(new_dir!==old_dir){errCode=FS.nodePermissions(old_dir,"w");if(errCode){throw new FS.ErrnoError(errCode)}}FS.hashRemoveNode(old_node);try{old_dir.node_ops.rename(old_node,new_dir,new_name);old_node.parent=new_dir}catch(e){throw e}finally{FS.hashAddNode(old_node)}},rmdir(path){var lookup=FS.lookupPath(path,{parent:true});var parent=lookup.node;var name=PATH.basename(path);var node=FS.lookupNode(parent,name);var errCode=FS.mayDelete(parent,name,true);if(errCode){throw new FS.ErrnoError(errCode)}if(!parent.node_ops.rmdir){throw new FS.ErrnoError(63)}if(FS.isMountpoint(node)){throw new FS.ErrnoError(10)}parent.node_ops.rmdir(parent,name);FS.destroyNode(node)},readdir(path){var lookup=FS.lookupPath(path,{follow:true});var node=lookup.node;var readdir=FS.checkOpExists(node.node_ops.readdir,54);return readdir(node)},unlink(path){var lookup=FS.lookupPath(path,{parent:true});var parent=lookup.node;if(!parent){throw new FS.ErrnoError(44)}var name=PATH.basename(path);var node=FS.lookupNode(parent,name);var errCode=FS.mayDelete(parent,name,false);if(errCode){throw new FS.ErrnoError(errCode)}if(!parent.node_ops.unlink){throw new FS.ErrnoError(63)}if(FS.isMountpoint(node)){throw new FS.ErrnoError(10)}parent.node_ops.unlink(parent,name);FS.destroyNode(node)},readlink(path){var lookup=FS.lookupPath(path);var link=lookup.node;if(!link){throw new FS.ErrnoError(44)}if(!link.node_ops.readlink){throw new FS.ErrnoError(28)}return link.node_ops.readlink(link)},stat(path,dontFollow){var lookup=FS.lookupPath(path,{follow:!dontFollow});var node=lookup.node;var getattr=FS.checkOpExists(node.node_ops.getattr,63);return getattr(node)},fstat(fd){var stream=FS.getStreamChecked(fd);var node=stream.node;var getattr=stream.stream_ops.getattr;var arg=getattr?stream:node;getattr??=node.node_ops.getattr;FS.checkOpExists(getattr,63);return getattr(arg)},lstat(path){return FS.stat(path,true)},doChmod(stream,node,mode,dontFollow){FS.doSetAttr(stream,node,{mode:mode&4095|node.mode&~4095,ctime:Date.now(),dontFollow})},chmod(path,mode,dontFollow){var node;if(typeof path=="string"){var lookup=FS.lookupPath(path,{follow:!dontFollow});node=lookup.node}else{node=path}FS.doChmod(null,node,mode,dontFollow)},lchmod(path,mode){FS.chmod(path,mode,true)},fchmod(fd,mode){var stream=FS.getStreamChecked(fd);FS.doChmod(stream,stream.node,mode,false)},doChown(stream,node,dontFollow){FS.doSetAttr(stream,node,{timestamp:Date.now(),dontFollow})},chown(path,uid,gid,dontFollow){var node;if(typeof path=="string"){var lookup=FS.lookupPath(path,{follow:!dontFollow});node=lookup.node}else{node=path}FS.doChown(null,node,dontFollow)},lchown(path,uid,gid){FS.chown(path,uid,gid,true)},fchown(fd,uid,gid){var stream=FS.getStreamChecked(fd);FS.doChown(stream,stream.node,false)},doTruncate(stream,node,len){if(FS.isDir(node.mode)){throw new FS.ErrnoError(31)}if(!FS.isFile(node.mode)){throw new FS.ErrnoError(28)}var errCode=FS.nodePermissions(node,"w");if(errCode){throw new FS.ErrnoError(errCode)}FS.doSetAttr(stream,node,{size:len,timestamp:Date.now()})},truncate(path,len){if(len<0){throw new FS.ErrnoError(28)}var node;if(typeof path=="string"){var lookup=FS.lookupPath(path,{follow:true});node=lookup.node}else{node=path}FS.doTruncate(null,node,len)},ftruncate(fd,len){var stream=FS.getStreamChecked(fd);if(len<0||(stream.flags&2097155)===0){throw new FS.ErrnoError(28)}FS.doTruncate(stream,stream.node,len)},utime(path,atime,mtime){var lookup=FS.lookupPath(path,{follow:true});var node=lookup.node;var setattr=FS.checkOpExists(node.node_ops.setattr,63);setattr(node,{atime,mtime})},open(path,flags,mode=438){if(path===""){throw new FS.ErrnoError(44)}flags=typeof flags=="string"?FS_modeStringToFlags(flags):flags;if(flags&64){mode=mode&4095|32768}else{mode=0}var node;var isDirPath;if(typeof path=="object"){node=path}else{isDirPath=path.endsWith("/");var lookup=FS.lookupPath(path,{follow:!(flags&131072),noent_okay:true});node=lookup.node;path=lookup.path}var created=false;if(flags&64){if(node){if(flags&128){throw new FS.ErrnoError(20)}}else if(isDirPath){throw new FS.ErrnoError(31)}else{node=FS.mknod(path,mode|511,0);created=true}}if(!node){throw new FS.ErrnoError(44)}if(FS.isChrdev(node.mode)){flags&=~512}if(flags&65536&&!FS.isDir(node.mode)){throw new FS.ErrnoError(54)}if(!created){var errCode=FS.mayOpen(node,flags);if(errCode){throw new FS.ErrnoError(errCode)}}if(flags&512&&!created){FS.truncate(node,0)}flags&=~(128|512|131072);var stream=FS.createStream({node,path:FS.getPath(node),flags,seekable:true,position:0,stream_ops:node.stream_ops,ungotten:[],error:false});if(stream.stream_ops.open){stream.stream_ops.open(stream)}if(created){FS.chmod(node,mode&511)}if(Module["logReadFiles"]&&!(flags&1)){if(!(path in FS.readFiles)){FS.readFiles[path]=1}}return stream},close(stream){if(FS.isClosed(stream)){throw new FS.ErrnoError(8)}if(stream.getdents)stream.getdents=null;try{if(stream.stream_ops.close){stream.stream_ops.close(stream)}}catch(e){throw e}finally{FS.closeStream(stream.fd)}stream.fd=null},isClosed(stream){return stream.fd===null},llseek(stream,offset,whence){if(FS.isClosed(stream)){throw new FS.ErrnoError(8)}if(!stream.seekable||!stream.stream_ops.llseek){throw new FS.ErrnoError(70)}if(whence!=0&&whence!=1&&whence!=2){throw new FS.ErrnoError(28)}stream.position=stream.stream_ops.llseek(stream,offset,whence);stream.ungotten=[];return stream.position},read(stream,buffer,offset,length,position){if(length<0||position<0){throw new FS.ErrnoError(28)}if(FS.isClosed(stream)){throw new FS.ErrnoError(8)}if((stream.flags&2097155)===1){throw new FS.ErrnoError(8)}if(FS.isDir(stream.node.mode)){throw new FS.ErrnoError(31)}if(!stream.stream_ops.read){throw new FS.ErrnoError(28)}var seeking=typeof position!="undefined";if(!seeking){position=stream.position}else if(!stream.seekable){throw new FS.ErrnoError(70)}var bytesRead=stream.stream_ops.read(stream,buffer,offset,length,position);if(!seeking)stream.position+=bytesRead;return bytesRead},write(stream,buffer,offset,length,position,canOwn){if(length<0||position<0){throw new FS.ErrnoError(28)}if(FS.isClosed(stream)){throw new FS.ErrnoError(8)}if((stream.flags&2097155)===0){throw new FS.ErrnoError(8)}if(FS.isDir(stream.node.mode)){throw new FS.ErrnoError(31)}if(!stream.stream_ops.write){throw new FS.ErrnoError(28)}if(stream.seekable&&stream.flags&1024){FS.llseek(stream,0,2)}var seeking=typeof position!="undefined";if(!seeking){position=stream.position}else if(!stream.seekable){throw new FS.ErrnoError(70)}var bytesWritten=stream.stream_ops.write(stream,buffer,offset,length,position,canOwn);if(!seeking)stream.position+=bytesWritten;return bytesWritten},mmap(stream,length,position,prot,flags){if((prot&2)!==0&&(flags&2)===0&&(stream.flags&2097155)!==2){throw new FS.ErrnoError(2)}if((stream.flags&2097155)===1){throw new FS.ErrnoError(2)}if(!stream.stream_ops.mmap){throw new FS.ErrnoError(43)}if(!length){throw new FS.ErrnoError(28)}return stream.stream_ops.mmap(stream,length,position,prot,flags)},msync(stream,buffer,offset,length,mmapFlags){if(!stream.stream_ops.msync){return 0}return stream.stream_ops.msync(stream,buffer,offset,length,mmapFlags)},ioctl(stream,cmd,arg){if(!stream.stream_ops.ioctl){throw new FS.ErrnoError(59)}return stream.stream_ops.ioctl(stream,cmd,arg)},readFile(path,opts={}){opts.flags=opts.flags||0;opts.encoding=opts.encoding||"binary";if(opts.encoding!=="utf8"&&opts.encoding!=="binary"){abort(`Invalid encoding type "${opts.encoding}"`)}var stream=FS.open(path,opts.flags);var stat=FS.stat(path);var length=stat.size;var buf=new Uint8Array(length);FS.read(stream,buf,0,length,0);if(opts.encoding==="utf8"){buf=UTF8ArrayToString(buf)}FS.close(stream);return buf},writeFile(path,data,opts={}){opts.flags=opts.flags||577;var stream=FS.open(path,opts.flags,opts.mode);if(typeof data=="string"){data=new Uint8Array(intArrayFromString(data,true))}if(ArrayBuffer.isView(data)){FS.write(stream,data,0,data.byteLength,undefined,opts.canOwn)}else{abort("Unsupported data type")}FS.close(stream)},cwd:()=>FS.currentPath,chdir(path){var lookup=FS.lookupPath(path,{follow:true});if(lookup.node===null){throw new FS.ErrnoError(44)}if(!FS.isDir(lookup.node.mode)){throw new FS.ErrnoError(54)}var errCode=FS.nodePermissions(lookup.node,"x");if(errCode){throw new FS.ErrnoError(errCode)}FS.currentPath=lookup.path},createDefaultDirectories(){FS.mkdir("/tmp");FS.mkdir("/home");FS.mkdir("/home/web_user")},createDefaultDevices(){FS.mkdir("/dev");FS.registerDevice(FS.makedev(1,3),{read:()=>0,write:(stream,buffer,offset,length,pos)=>length,llseek:()=>0});FS.mkdev("/dev/null",FS.makedev(1,3));TTY.register(FS.makedev(5,0),TTY.default_tty_ops);TTY.register(FS.makedev(6,0),TTY.default_tty1_ops);FS.mkdev("/dev/tty",FS.makedev(5,0));FS.mkdev("/dev/tty1",FS.makedev(6,0));var randomBuffer=new Uint8Array(1024),randomLeft=0;var randomByte=()=>{if(randomLeft===0){randomFill(randomBuffer);randomLeft=randomBuffer.byteLength}return randomBuffer[--randomLeft]};FS.createDevice("/dev","random",randomByte);FS.createDevice("/dev","urandom",randomByte);FS.mkdir("/dev/shm");FS.mkdir("/dev/shm/tmp")},createSpecialDirectories(){FS.mkdir("/proc");var proc_self=FS.mkdir("/proc/self");FS.mkdir("/proc/self/fd");FS.mount({mount(){var node=FS.createNode(proc_self,"fd",16895,73);node.stream_ops={llseek:MEMFS.stream_ops.llseek};node.node_ops={lookup(parent,name){var fd=+name;var stream=FS.getStreamChecked(fd);var ret={parent:null,mount:{mountpoint:"fake"},node_ops:{readlink:()=>stream.path},id:fd+1};ret.parent=ret;return ret},readdir(){return Array.from(FS.streams.entries()).filter(([k,v])=>v).map(([k,v])=>k.toString())}};return node}},{},"/proc/self/fd")},createStandardStreams(input,output,error){if(input){FS.createDevice("/dev","stdin",input)}else{FS.symlink("/dev/tty","/dev/stdin")}if(output){FS.createDevice("/dev","stdout",null,output)}else{FS.symlink("/dev/tty","/dev/stdout")}if(error){FS.createDevice("/dev","stderr",null,error)}else{FS.symlink("/dev/tty1","/dev/stderr")}var stdin=FS.open("/dev/stdin",0);var stdout=FS.open("/dev/stdout",1);var stderr=FS.open("/dev/stderr",1)},staticInit(){FS.nameTable=new Array(4096);FS.mount(MEMFS,{},"/");FS.createDefaultDirectories();FS.createDefaultDevices();FS.createSpecialDirectories();FS.filesystems={MEMFS}},init(input,output,error){FS.initialized=true;input??=Module["stdin"];output??=Module["stdout"];error??=Module["stderr"];FS.createStandardStreams(input,output,error)},quit(){FS.initialized=false;for(var stream of FS.streams){if(stream){FS.close(stream)}}},findObject(path,dontResolveLastLink){var ret=FS.analyzePath(path,dontResolveLastLink);if(!ret.exists){return null}return ret.object},analyzePath(path,dontResolveLastLink){try{var lookup=FS.lookupPath(path,{follow:!dontResolveLastLink});path=lookup.path}catch(e){}var ret={isRoot:false,exists:false,error:0,name:null,path:null,object:null,parentExists:false,parentPath:null,parentObject:null};try{var lookup=FS.lookupPath(path,{parent:true});ret.parentExists=true;ret.parentPath=lookup.path;ret.parentObject=lookup.node;ret.name=PATH.basename(path);lookup=FS.lookupPath(path,{follow:!dontResolveLastLink});ret.exists=true;ret.path=lookup.path;ret.object=lookup.node;ret.name=lookup.node.name;ret.isRoot=lookup.path==="/"}catch(e){ret.error=e.errno}return ret},createPath(parent,path,canRead,canWrite){parent=typeof parent=="string"?parent:FS.getPath(parent);var parts=path.split("/").reverse();while(parts.length){var part=parts.pop();if(!part)continue;var current=PATH.join2(parent,part);try{FS.mkdir(current)}catch(e){if(e.errno!=20)throw e}parent=current}return current},createFile(parent,name,properties,canRead,canWrite){var path=PATH.join2(typeof parent=="string"?parent:FS.getPath(parent),name);var mode=FS_getMode(canRead,canWrite);return FS.create(path,mode)},createDataFile(parent,name,data,canRead,canWrite,canOwn){var path=name;if(parent){parent=typeof parent=="string"?parent:FS.getPath(parent);path=name?PATH.join2(parent,name):parent}var mode=FS_getMode(canRead,canWrite);var node=FS.create(path,mode);if(data){if(typeof data=="string"){var arr=new Array(data.length);for(var i=0,len=data.length;i<len;++i)arr[i]=data.charCodeAt(i);data=arr}FS.chmod(node,mode|146);var stream=FS.open(node,577);FS.write(stream,data,0,data.length,0,canOwn);FS.close(stream);FS.chmod(node,mode)}},createDevice(parent,name,input,output){var path=PATH.join2(typeof parent=="string"?parent:FS.getPath(parent),name);var mode=FS_getMode(!!input,!!output);FS.createDevice.major??=64;var dev=FS.makedev(FS.createDevice.major++,0);FS.registerDevice(dev,{open(stream){stream.seekable=false},close(stream){if(output?.buffer?.length){output(10)}},read(stream,buffer,offset,length,pos){var bytesRead=0;for(var i=0;i<length;i++){var result;try{result=input()}catch(e){throw new FS.ErrnoError(29)}if(result===undefined&&bytesRead===0){throw new FS.ErrnoError(6)}if(result===null||result===undefined)break;bytesRead++;buffer[offset+i]=result}if(bytesRead){stream.node.atime=Date.now()}return bytesRead},write(stream,buffer,offset,length,pos){for(var i=0;i<length;i++){try{output(buffer[offset+i])}catch(e){throw new FS.ErrnoError(29)}}if(length){stream.node.mtime=stream.node.ctime=Date.now()}return i}});return FS.mkdev(path,mode,dev)},forceLoadFile(obj){if(obj.isDevice||obj.isFolder||obj.link||obj.contents)return true;if(globalThis.XMLHttpRequest){abort("Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.")}else{try{obj.contents=readBinary(obj.url)}catch(e){throw new FS.ErrnoError(29)}}},createLazyFile(parent,name,url,canRead,canWrite){class LazyUint8Array{lengthKnown=false;chunks=[];get(idx){if(idx>this.length-1||idx<0){return undefined}var chunkOffset=idx%this.chunkSize;var chunkNum=idx/this.chunkSize|0;return this.getter(chunkNum)[chunkOffset]}setDataGetter(getter){this.getter=getter}cacheLength(){var xhr=new XMLHttpRequest;xhr.open("HEAD",url,false);xhr.send(null);if(!(xhr.status>=200&&xhr.status<300||xhr.status===304))abort("Couldn't load "+url+". Status: "+xhr.status);var datalength=Number(xhr.getResponseHeader("Content-length"));var header;var hasByteServing=(header=xhr.getResponseHeader("Accept-Ranges"))&&header==="bytes";var usesGzip=(header=xhr.getResponseHeader("Content-Encoding"))&&header==="gzip";var chunkSize=1024*1024;if(!hasByteServing)chunkSize=datalength;var doXHR=(from,to)=>{if(from>to)abort("invalid range ("+from+", "+to+") or no bytes requested!");if(to>datalength-1)abort("only "+datalength+" bytes available! programmer error!");var xhr=new XMLHttpRequest;xhr.open("GET",url,false);if(datalength!==chunkSize)xhr.setRequestHeader("Range","bytes="+from+"-"+to);xhr.responseType="arraybuffer";if(xhr.overrideMimeType){xhr.overrideMimeType("text/plain; charset=x-user-defined")}xhr.send(null);if(!(xhr.status>=200&&xhr.status<300||xhr.status===304))abort("Couldn't load "+url+". Status: "+xhr.status);if(xhr.response!==undefined){return new Uint8Array(xhr.response||[])}return intArrayFromString(xhr.responseText||"",true)};var lazyArray=this;lazyArray.setDataGetter(chunkNum=>{var start=chunkNum*chunkSize;var end=(chunkNum+1)*chunkSize-1;end=Math.min(end,datalength-1);if(typeof lazyArray.chunks[chunkNum]=="undefined"){lazyArray.chunks[chunkNum]=doXHR(start,end)}if(typeof lazyArray.chunks[chunkNum]=="undefined")abort("doXHR failed!");return lazyArray.chunks[chunkNum]});if(usesGzip||!datalength){chunkSize=datalength=1;datalength=this.getter(0).length;chunkSize=datalength;out("LazyFiles on gzip forces download of the whole file when length is accessed")}this._length=datalength;this._chunkSize=chunkSize;this.lengthKnown=true}get length(){if(!this.lengthKnown){this.cacheLength()}return this._length}get chunkSize(){if(!this.lengthKnown){this.cacheLength()}return this._chunkSize}}if(globalThis.XMLHttpRequest){if(!ENVIRONMENT_IS_WORKER)abort("Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc");var lazyArray=new LazyUint8Array;var properties={isDevice:false,contents:lazyArray}}else{var properties={isDevice:false,url}}var node=FS.createFile(parent,name,properties,canRead,canWrite);if(properties.contents){node.contents=properties.contents}else if(properties.url){node.contents=null;node.url=properties.url}Object.defineProperties(node,{usedBytes:{get:function(){return this.contents.length}}});var stream_ops={};for(const[key,fn]of Object.entries(node.stream_ops)){stream_ops[key]=(...args)=>{FS.forceLoadFile(node);return fn(...args)}}function writeChunks(stream,buffer,offset,length,position){var contents=stream.node.contents;if(position>=contents.length)return 0;var size=Math.min(contents.length-position,length);if(contents.slice){for(var i=0;i<size;i++){buffer[offset+i]=contents[position+i]}}else{for(var i=0;i<size;i++){buffer[offset+i]=contents.get(position+i)}}return size}stream_ops.read=(stream,buffer,offset,length,position)=>{FS.forceLoadFile(node);return writeChunks(stream,buffer,offset,length,position)};stream_ops.mmap=(stream,length,position,prot,flags)=>{FS.forceLoadFile(node);var ptr=mmapAlloc(length);if(!ptr){throw new FS.ErrnoError(48)}writeChunks(stream,HEAP8,ptr,length,position);return{ptr,allocated:true}};node.stream_ops=stream_ops;return node}};var UTF8ToString=(ptr,maxBytesToRead,ignoreNul)=>ptr?UTF8ArrayToString(HEAPU8,ptr,maxBytesToRead,ignoreNul):"";var SYSCALLS={calculateAt(dirfd,path,allowEmpty){if(PATH.isAbs(path)){return path}var dir;if(dirfd===-100){dir=FS.cwd()}else{var dirstream=SYSCALLS.getStreamFromFD(dirfd);dir=dirstream.path}if(path.length==0){if(!allowEmpty){throw new FS.ErrnoError(44)}return dir}return dir+"/"+path},writeStat(buf,stat){HEAPU32[buf>>2]=stat.dev;HEAPU32[buf+4>>2]=stat.mode;HEAPU32[buf+8>>2]=stat.nlink;HEAPU32[buf+12>>2]=stat.uid;HEAPU32[buf+16>>2]=stat.gid;HEAPU32[buf+20>>2]=stat.rdev;HEAP64[buf+24>>3]=BigInt(stat.size);HEAP32[buf+32>>2]=4096;HEAP32[buf+36>>2]=stat.blocks;var atime=stat.atime.getTime();var mtime=stat.mtime.getTime();var ctime=stat.ctime.getTime();HEAP64[buf+40>>3]=BigInt(Math.floor(atime/1e3));HEAPU32[buf+48>>2]=atime%1e3*1e3*1e3;HEAP64[buf+56>>3]=BigInt(Math.floor(mtime/1e3));HEAPU32[buf+64>>2]=mtime%1e3*1e3*1e3;HEAP64[buf+72>>3]=BigInt(Math.floor(ctime/1e3));HEAPU32[buf+80>>2]=ctime%1e3*1e3*1e3;HEAP64[buf+88>>3]=BigInt(stat.ino);return 0},writeStatFs(buf,stats){HEAPU32[buf+4>>2]=stats.bsize;HEAPU32[buf+60>>2]=stats.bsize;HEAP64[buf+8>>3]=BigInt(stats.blocks);HEAP64[buf+16>>3]=BigInt(stats.bfree);HEAP64[buf+24>>3]=BigInt(stats.bavail);HEAP64[buf+32>>3]=BigInt(stats.files);HEAP64[buf+40>>3]=BigInt(stats.ffree);HEAPU32[buf+48>>2]=stats.fsid;HEAPU32[buf+64>>2]=stats.flags;HEAPU32[buf+56>>2]=stats.namelen},doMsync(addr,stream,len,flags,offset){if(!FS.isFile(stream.node.mode)){throw new FS.ErrnoError(43)}if(flags&2){return 0}var buffer=HEAPU8.slice(addr,addr+len);FS.msync(stream,buffer,offset,len,flags)},getStreamFromFD(fd){var stream=FS.getStreamChecked(fd);return stream},varargs:undefined,getStr(ptr){var ret=UTF8ToString(ptr);return ret}};function ___syscall_fcntl64(fd,cmd,varargs){SYSCALLS.varargs=varargs;try{var stream=SYSCALLS.getStreamFromFD(fd);switch(cmd){case 0:{var arg=syscallGetVarargI();if(arg<0){return-28}while(FS.streams[arg]){arg++}var newStream;newStream=FS.dupStream(stream,arg);return newStream.fd}case 1:case 2:return 0;case 3:return stream.flags;case 4:{var arg=syscallGetVarargI();stream.flags|=arg;return 0}case 12:{var arg=syscallGetVarargP();var offset=0;HEAP16[arg+offset>>1]=2;return 0}case 13:case 14:return 0}return-28}catch(e){if(typeof FS=="undefined"||!(e.name==="ErrnoError"))throw e;return-e.errno}}function ___syscall_fstat64(fd,buf){try{return SYSCALLS.writeStat(buf,FS.fstat(fd))}catch(e){if(typeof FS=="undefined"||!(e.name==="ErrnoError"))throw e;return-e.errno}}var stringToUTF8=(str,outPtr,maxBytesToWrite)=>stringToUTF8Array(str,HEAPU8,outPtr,maxBytesToWrite);function ___syscall_getcwd(buf,size){try{if(size===0)return-28;var cwd=FS.cwd();var cwdLengthInBytes=lengthBytesUTF8(cwd)+1;if(size<cwdLengthInBytes)return-68;stringToUTF8(cwd,buf,size);return cwdLengthInBytes}catch(e){if(typeof FS=="undefined"||!(e.name==="ErrnoError"))throw e;return-e.errno}}function ___syscall_getdents64(fd,dirp,count){try{var stream=SYSCALLS.getStreamFromFD(fd);stream.getdents||=FS.readdir(stream.path);var struct_size=280;var pos=0;var off=FS.llseek(stream,0,1);var startIdx=Math.floor(off/struct_size);var endIdx=Math.min(stream.getdents.length,startIdx+Math.floor(count/struct_size));for(var idx=startIdx;idx<endIdx;idx++){var id;var type;var name=stream.getdents[idx];if(name==="."){id=stream.node.id;type=4}else if(name===".."){var lookup=FS.lookupPath(stream.path,{parent:true});id=lookup.node.id;type=4}else{var child;try{child=FS.lookupNode(stream.node,name)}catch(e){if(e?.errno===28){continue}throw e}id=child.id;type=FS.isChrdev(child.mode)?2:FS.isDir(child.mode)?4:FS.isLink(child.mode)?10:8}HEAP64[dirp+pos>>3]=BigInt(id);HEAP64[dirp+pos+8>>3]=BigInt((idx+1)*struct_size);HEAP16[dirp+pos+16>>1]=280;HEAP8[dirp+pos+18]=type;stringToUTF8(name,dirp+pos+19,256);pos+=struct_size}FS.llseek(stream,idx*struct_size,0);return pos}catch(e){if(typeof FS=="undefined"||!(e.name==="ErrnoError"))throw e;return-e.errno}}function ___syscall_ioctl(fd,op,varargs){SYSCALLS.varargs=varargs;try{var stream=SYSCALLS.getStreamFromFD(fd);switch(op){case 21509:{if(!stream.tty)return-59;return 0}case 21505:{if(!stream.tty)return-59;if(stream.tty.ops.ioctl_tcgets){var termios=stream.tty.ops.ioctl_tcgets(stream);var argp=syscallGetVarargP();HEAP32[argp>>2]=termios.c_iflag||0;HEAP32[argp+4>>2]=termios.c_oflag||0;HEAP32[argp+8>>2]=termios.c_cflag||0;HEAP32[argp+12>>2]=termios.c_lflag||0;for(var i=0;i<32;i++){HEAP8[argp+i+17]=termios.c_cc[i]||0}return 0}return 0}case 21510:case 21511:case 21512:{if(!stream.tty)return-59;return 0}case 21506:case 21507:case 21508:{if(!stream.tty)return-59;if(stream.tty.ops.ioctl_tcsets){var argp=syscallGetVarargP();var c_iflag=HEAP32[argp>>2];var c_oflag=HEAP32[argp+4>>2];var c_cflag=HEAP32[argp+8>>2];var c_lflag=HEAP32[argp+12>>2];var c_cc=[];for(var i=0;i<32;i++){c_cc.push(HEAP8[argp+i+17])}return stream.tty.ops.ioctl_tcsets(stream.tty,op,{c_iflag,c_oflag,c_cflag,c_lflag,c_cc})}return 0}case 21519:{if(!stream.tty)return-59;var argp=syscallGetVarargP();HEAP32[argp>>2]=0;return 0}case 21520:{if(!stream.tty)return-59;return-28}case 21537:case 21531:{var argp=syscallGetVarargP();return FS.ioctl(stream,op,argp)}case 21523:{if(!stream.tty)return-59;if(stream.tty.ops.ioctl_tiocgwinsz){var winsize=stream.tty.ops.ioctl_tiocgwinsz(stream.tty);var argp=syscallGetVarargP();HEAP16[argp>>1]=winsize[0];HEAP16[argp+2>>1]=winsize[1]}return 0}case 21524:{if(!stream.tty)return-59;return 0}case 21515:{if(!stream.tty)return-59;return 0}default:return-28}}catch(e){if(typeof FS=="undefined"||!(e.name==="ErrnoError"))throw e;return-e.errno}}function ___syscall_lstat64(path,buf){try{path=SYSCALLS.getStr(path);return SYSCALLS.writeStat(buf,FS.lstat(path))}catch(e){if(typeof FS=="undefined"||!(e.name==="ErrnoError"))throw e;return-e.errno}}function ___syscall_mkdirat(dirfd,path,mode){try{path=SYSCALLS.getStr(path);path=SYSCALLS.calculateAt(dirfd,path);FS.mkdir(path,mode,0);return 0}catch(e){if(typeof FS=="undefined"||!(e.name==="ErrnoError"))throw e;return-e.errno}}function ___syscall_newfstatat(dirfd,path,buf,flags){try{path=SYSCALLS.getStr(path);var nofollow=flags&256;var allowEmpty=flags&4096;flags=flags&~6400;path=SYSCALLS.calculateAt(dirfd,path,allowEmpty);return SYSCALLS.writeStat(buf,nofollow?FS.lstat(path):FS.stat(path))}catch(e){if(typeof FS=="undefined"||!(e.name==="ErrnoError"))throw e;return-e.errno}}function ___syscall_openat(dirfd,path,flags,varargs){SYSCALLS.varargs=varargs;try{path=SYSCALLS.getStr(path);path=SYSCALLS.calculateAt(dirfd,path);var mode=varargs?syscallGetVarargI():0;return FS.open(path,flags,mode).fd}catch(e){if(typeof FS=="undefined"||!(e.name==="ErrnoError"))throw e;return-e.errno}}function ___syscall_readlinkat(dirfd,path,buf,bufsize){try{path=SYSCALLS.getStr(path);path=SYSCALLS.calculateAt(dirfd,path);if(bufsize<=0)return-28;var ret=FS.readlink(path);var len=Math.min(bufsize,lengthBytesUTF8(ret));var endChar=HEAP8[buf+len];stringToUTF8(ret,buf,bufsize+1);HEAP8[buf+len]=endChar;return len}catch(e){if(typeof FS=="undefined"||!(e.name==="ErrnoError"))throw e;return-e.errno}}function ___syscall_rmdir(path){try{path=SYSCALLS.getStr(path);FS.rmdir(path);return 0}catch(e){if(typeof FS=="undefined"||!(e.name==="ErrnoError"))throw e;return-e.errno}}function ___syscall_stat64(path,buf){try{path=SYSCALLS.getStr(path);return SYSCALLS.writeStat(buf,FS.stat(path))}catch(e){if(typeof FS=="undefined"||!(e.name==="ErrnoError"))throw e;return-e.errno}}function ___syscall_unlinkat(dirfd,path,flags){try{path=SYSCALLS.getStr(path);path=SYSCALLS.calculateAt(dirfd,path);if(!flags){FS.unlink(path)}else if(flags===512){FS.rmdir(path)}else{return-28}return 0}catch(e){if(typeof FS=="undefined"||!(e.name==="ErrnoError"))throw e;return-e.errno}}var __abort_js=()=>abort("");var INT53_MAX=9007199254740992;var INT53_MIN=-9007199254740992;var bigintToI53Checked=num=>num<INT53_MIN||num>INT53_MAX?NaN:Number(num);function __gmtime_js(time,tmPtr){time=bigintToI53Checked(time);var date=new Date(time*1e3);HEAP32[tmPtr>>2]=date.getUTCSeconds();HEAP32[tmPtr+4>>2]=date.getUTCMinutes();HEAP32[tmPtr+8>>2]=date.getUTCHours();HEAP32[tmPtr+12>>2]=date.getUTCDate();HEAP32[tmPtr+16>>2]=date.getUTCMonth();HEAP32[tmPtr+20>>2]=date.getUTCFullYear()-1900;HEAP32[tmPtr+24>>2]=date.getUTCDay();var start=Date.UTC(date.getUTCFullYear(),0,1,0,0,0,0);var yday=(date.getTime()-start)/(1e3*60*60*24)|0;HEAP32[tmPtr+28>>2]=yday}var isLeapYear=year=>year%4===0&&(year%100!==0||year%400===0);var MONTH_DAYS_LEAP_CUMULATIVE=[0,31,60,91,121,152,182,213,244,274,305,335];var MONTH_DAYS_REGULAR_CUMULATIVE=[0,31,59,90,120,151,181,212,243,273,304,334];var ydayFromDate=date=>{var leap=isLeapYear(date.getFullYear());var monthDaysCumulative=leap?MONTH_DAYS_LEAP_CUMULATIVE:MONTH_DAYS_REGULAR_CUMULATIVE;var yday=monthDaysCumulative[date.getMonth()]+date.getDate()-1;return yday};function __localtime_js(time,tmPtr){time=bigintToI53Checked(time);var date=new Date(time*1e3);HEAP32[tmPtr>>2]=date.getSeconds();HEAP32[tmPtr+4>>2]=date.getMinutes();HEAP32[tmPtr+8>>2]=date.getHours();HEAP32[tmPtr+12>>2]=date.getDate();HEAP32[tmPtr+16>>2]=date.getMonth();HEAP32[tmPtr+20>>2]=date.getFullYear()-1900;HEAP32[tmPtr+24>>2]=date.getDay();var yday=ydayFromDate(date)|0;HEAP32[tmPtr+28>>2]=yday;HEAP32[tmPtr+36>>2]=-(date.getTimezoneOffset()*60);var start=new Date(date.getFullYear(),0,1);var summerOffset=new Date(date.getFullYear(),6,1).getTimezoneOffset();var winterOffset=start.getTimezoneOffset();var dst=(summerOffset!=winterOffset&&date.getTimezoneOffset()==Math.min(winterOffset,summerOffset))|0;HEAP32[tmPtr+32>>2]=dst}var __mktime_js=function(tmPtr){var ret=(()=>{var date=new Date(HEAP32[tmPtr+20>>2]+1900,HEAP32[tmPtr+16>>2],HEAP32[tmPtr+12>>2],HEAP32[tmPtr+8>>2],HEAP32[tmPtr+4>>2],HEAP32[tmPtr>>2],0);var dst=HEAP32[tmPtr+32>>2];var guessedOffset=date.getTimezoneOffset();var start=new Date(date.getFullYear(),0,1);var summerOffset=new Date(date.getFullYear(),6,1).getTimezoneOffset();var winterOffset=start.getTimezoneOffset();var dstOffset=Math.min(winterOffset,summerOffset);if(dst<0){HEAP32[tmPtr+32>>2]=Number(summerOffset!=winterOffset&&dstOffset==guessedOffset)}else if(dst>0!=(dstOffset==guessedOffset)){var nonDstOffset=Math.max(winterOffset,summerOffset);var trueOffset=dst>0?dstOffset:nonDstOffset;date.setTime(date.getTime()+(trueOffset-guessedOffset)*6e4)}HEAP32[tmPtr+24>>2]=date.getDay();var yday=ydayFromDate(date)|0;HEAP32[tmPtr+28>>2]=yday;HEAP32[tmPtr>>2]=date.getSeconds();HEAP32[tmPtr+4>>2]=date.getMinutes();HEAP32[tmPtr+8>>2]=date.getHours();HEAP32[tmPtr+12>>2]=date.getDate();HEAP32[tmPtr+16>>2]=date.getMonth();HEAP32[tmPtr+20>>2]=date.getYear();var timeMs=date.getTime();if(isNaN(timeMs)){return-1}return timeMs/1e3})();return BigInt(ret)};function __mmap_js(len,prot,flags,fd,offset,allocated,addr){offset=bigintToI53Checked(offset);try{var stream=SYSCALLS.getStreamFromFD(fd);var res=FS.mmap(stream,len,offset,prot,flags);var ptr=res.ptr;HEAP32[allocated>>2]=res.allocated;HEAPU32[addr>>2]=ptr;return 0}catch(e){if(typeof FS=="undefined"||!(e.name==="ErrnoError"))throw e;return-e.errno}}function __munmap_js(addr,len,prot,flags,fd,offset){offset=bigintToI53Checked(offset);try{var stream=SYSCALLS.getStreamFromFD(fd);if(prot&2){SYSCALLS.doMsync(addr,stream,len,flags,offset)}}catch(e){if(typeof FS=="undefined"||!(e.name==="ErrnoError"))throw e;return-e.errno}}var __tzset_js=(timezone,daylight,std_name,dst_name)=>{var currentYear=(new Date).getFullYear();var winter=new Date(currentYear,0,1);var summer=new Date(currentYear,6,1);var winterOffset=winter.getTimezoneOffset();var summerOffset=summer.getTimezoneOffset();var stdTimezoneOffset=Math.max(winterOffset,summerOffset);HEAPU32[timezone>>2]=stdTimezoneOffset*60;HEAP32[daylight>>2]=Number(winterOffset!=summerOffset);var extractZone=timezoneOffset=>{var sign=timezoneOffset>=0?"-":"+";var absOffset=Math.abs(timezoneOffset);var hours=String(Math.floor(absOffset/60)).padStart(2,"0");var minutes=String(absOffset%60).padStart(2,"0");return`UTC${sign}${hours}${minutes}`};var winterName=extractZone(winterOffset);var summerName=extractZone(summerOffset);if(summerOffset<winterOffset){stringToUTF8(winterName,std_name,17);stringToUTF8(summerName,dst_name,17)}else{stringToUTF8(winterName,dst_name,17);stringToUTF8(summerName,std_name,17)}};var _emscripten_get_now=()=>performance.now();var _emscripten_date_now=()=>Date.now();var nowIsMonotonic=1;var checkWasiClock=clock_id=>clock_id>=0&&clock_id<=3;function _clock_time_get(clk_id,ignored_precision,ptime){ignored_precision=bigintToI53Checked(ignored_precision);if(!checkWasiClock(clk_id)){return 28}var now;if(clk_id===0){now=_emscripten_date_now()}else if(nowIsMonotonic){now=_emscripten_get_now()}else{return 52}var nsec=Math.round(now*1e3*1e3);HEAP64[ptime>>3]=BigInt(nsec);return 0}var readEmAsmArgsArray=[];var readEmAsmArgs=(sigPtr,buf)=>{readEmAsmArgsArray.length=0;var ch;while(ch=HEAPU8[sigPtr++]){var wide=ch!=105;wide&=ch!=112;buf+=wide&&buf%8?4:0;readEmAsmArgsArray.push(ch==112?HEAPU32[buf>>2]:ch==106?HEAP64[buf>>3]:ch==105?HEAP32[buf>>2]:HEAPF64[buf>>3]);buf+=wide?8:4}return readEmAsmArgsArray};var runEmAsmFunction=(code,sigPtr,argbuf)=>{var args=readEmAsmArgs(sigPtr,argbuf);return ASM_CONSTS[code](...args)};var _emscripten_asm_const_int=(code,sigPtr,argbuf)=>runEmAsmFunction(code,sigPtr,argbuf);var _emscripten_errn=(str,len)=>err(UTF8ToString(str,len));var getHeapMax=()=>2147483648;var _emscripten_get_heap_max=()=>getHeapMax();var UNWIND_CACHE={};var stringToNewUTF8=str=>{var size=lengthBytesUTF8(str)+1;var ret=_malloc(size);if(ret)stringToUTF8(str,ret,size);return ret};var convertFrameToPC=frame=>{var match;if(match=/\bwasm-function\[\d+\]:(0x[0-9a-f]+)/.exec(frame)){return+match[1]}else if(match=/:(\d+):\d+(?:\)|$)/.exec(frame)){return 2147483648|+match[1]}return 0};var saveInUnwindCache=callstack=>{for(var line of callstack){var pc=convertFrameToPC(line);if(pc){UNWIND_CACHE[pc]=line}}};var jsStackTrace=()=>(new Error).stack.toString();var _emscripten_stack_snapshot=()=>{var callstack=jsStackTrace().split("\n");if(callstack[0]=="Error"){callstack.shift()}saveInUnwindCache(callstack);UNWIND_CACHE.last_addr=convertFrameToPC(callstack[3]);UNWIND_CACHE.last_stack=callstack;return UNWIND_CACHE.last_addr};var _emscripten_pc_get_function=pc=>{var frame=UNWIND_CACHE[pc];if(!frame)return 0;var name;var match;if(match=/^\s+at .*\.wasm\.(.*) \(.*\)$/.exec(frame)){name=match[1]}else if(match=/^\s+at (.*) \(.*\)$/.exec(frame)){name=match[1]}else if(match=/^(.+?)@/.exec(frame)){name=match[1]}else{return 0}_free(_emscripten_pc_get_function.ret??0);_emscripten_pc_get_function.ret=stringToNewUTF8(name);return _emscripten_pc_get_function.ret};var growMemory=size=>{var oldHeapSize=wasmMemory.buffer.byteLength;var pages=(size-oldHeapSize+65535)/65536|0;try{wasmMemory.grow(pages);updateMemoryViews();return 1}catch(e){}};var _emscripten_resize_heap=requestedSize=>{var oldSize=HEAPU8.length;requestedSize>>>=0;var maxHeapSize=getHeapMax();if(requestedSize>maxHeapSize){return false}for(var cutDown=1;cutDown<=4;cutDown*=2){var overGrownHeapSize=oldSize*(1+.2/cutDown);overGrownHeapSize=Math.min(overGrownHeapSize,requestedSize+100663296);var newSize=Math.min(maxHeapSize,alignMemory(Math.max(requestedSize,overGrownHeapSize),65536));var replacement=growMemory(newSize);if(replacement){return true}}return false};var _emscripten_stack_unwind_buffer=(addr,buffer,count)=>{var stack;if(UNWIND_CACHE.last_addr==addr){stack=UNWIND_CACHE.last_stack}else{stack=jsStackTrace().split("\n");if(stack[0]=="Error"){stack.shift()}saveInUnwindCache(stack)}var offset=3;while(stack[offset]&&convertFrameToPC(stack[offset])!=addr){++offset}for(var i=0;i<count&&stack[i+offset];++i){HEAP32[buffer+i*4>>2]=convertFrameToPC(stack[i+offset])}return i};var ENV={};var getExecutableName=()=>thisProgram||"./this.program";var getEnvStrings=()=>{if(!getEnvStrings.strings){var lang=(globalThis.navigator?.language??"C").replace("-","_")+".UTF-8";var env={USER:"web_user",LOGNAME:"web_user",PATH:"/",PWD:"/",HOME:"/home/web_user",LANG:lang,_:getExecutableName()};for(var x in ENV){if(ENV[x]===undefined)delete env[x];else env[x]=ENV[x]}var strings=[];for(var x in env){strings.push(`${x}=${env[x]}`)}getEnvStrings.strings=strings}return getEnvStrings.strings};var _environ_get=(__environ,environ_buf)=>{var bufSize=0;var envp=0;for(var string of getEnvStrings()){var ptr=environ_buf+bufSize;HEAPU32[__environ+envp>>2]=ptr;bufSize+=stringToUTF8(string,ptr,Infinity)+1;envp+=4}return 0};var _environ_sizes_get=(penviron_count,penviron_buf_size)=>{var strings=getEnvStrings();HEAPU32[penviron_count>>2]=strings.length;var bufSize=0;for(var string of strings){bufSize+=lengthBytesUTF8(string)+1}HEAPU32[penviron_buf_size>>2]=bufSize;return 0};var runtimeKeepaliveCounter=0;var keepRuntimeAlive=()=>noExitRuntime||runtimeKeepaliveCounter>0;var _proc_exit=code=>{EXITSTATUS=code;if(!keepRuntimeAlive()){Module["onExit"]?.(code);ABORT=true}quit_(code,new ExitStatus(code))};function _fd_close(fd){try{var stream=SYSCALLS.getStreamFromFD(fd);FS.close(stream);return 0}catch(e){if(typeof FS=="undefined"||!(e.name==="ErrnoError"))throw e;return e.errno}}var doReadv=(stream,iov,iovcnt,offset)=>{var ret=0;for(var i=0;i<iovcnt;i++){var ptr=HEAPU32[iov>>2];var len=HEAPU32[iov+4>>2];iov+=8;var curr=FS.read(stream,HEAP8,ptr,len,offset);if(curr<0)return-1;ret+=curr;if(curr<len)break;if(typeof offset!="undefined"){offset+=curr}}return ret};function _fd_read(fd,iov,iovcnt,pnum){try{var stream=SYSCALLS.getStreamFromFD(fd);var num=doReadv(stream,iov,iovcnt);HEAPU32[pnum>>2]=num;return 0}catch(e){if(typeof FS=="undefined"||!(e.name==="ErrnoError"))throw e;return e.errno}}function _fd_seek(fd,offset,whence,newOffset){offset=bigintToI53Checked(offset);try{if(isNaN(offset))return 61;var stream=SYSCALLS.getStreamFromFD(fd);FS.llseek(stream,offset,whence);HEAP64[newOffset>>3]=BigInt(stream.position);if(stream.getdents&&offset===0&&whence===0)stream.getdents=null;return 0}catch(e){if(typeof FS=="undefined"||!(e.name==="ErrnoError"))throw e;return e.errno}}var doWritev=(stream,iov,iovcnt,offset)=>{var ret=0;for(var i=0;i<iovcnt;i++){var ptr=HEAPU32[iov>>2];var len=HEAPU32[iov+4>>2];iov+=8;var curr=FS.write(stream,HEAP8,ptr,len,offset);if(curr<0)return-1;ret+=curr;if(curr<len){break}if(typeof offset!="undefined"){offset+=curr}}return ret};function _fd_write(fd,iov,iovcnt,pnum){try{var stream=SYSCALLS.getStreamFromFD(fd);var num=doWritev(stream,iov,iovcnt);HEAPU32[pnum>>2]=num;return 0}catch(e){if(typeof FS=="undefined"||!(e.name==="ErrnoError"))throw e;return e.errno}}var getCFunc=ident=>{var func=Module["_"+ident];return func};var writeArrayToMemory=(array,buffer)=>{HEAP8.set(array,buffer)};var stackAlloc=sz=>__emscripten_stack_alloc(sz);var stringToUTF8OnStack=str=>{var size=lengthBytesUTF8(str)+1;var ret=stackAlloc(size);stringToUTF8(str,ret,size);return ret};var ccall=(ident,returnType,argTypes,args,opts)=>{var toC={string:str=>{var ret=0;if(str!==null&&str!==undefined&&str!==0){ret=stringToUTF8OnStack(str)}return ret},array:arr=>{var ret=stackAlloc(arr.length);writeArrayToMemory(arr,ret);return ret}};function convertReturnValue(ret){if(returnType==="string"){return UTF8ToString(ret)}if(returnType==="boolean")return Boolean(ret);return ret}var func=getCFunc(ident);var cArgs=[];var stack=0;if(args){for(var i=0;i<args.length;i++){var converter=toC[argTypes[i]];if(converter){if(stack===0)stack=stackSave();cArgs[i]=converter(args[i])}else{cArgs[i]=args[i]}}}var ret=func(...cArgs);function onDone(ret){if(stack!==0)stackRestore(stack);return convertReturnValue(ret)}ret=onDone(ret);return ret};var FS_createPath=(...args)=>FS.createPath(...args);var FS_unlink=(...args)=>FS.unlink(...args);var FS_createLazyFile=(...args)=>FS.createLazyFile(...args);var FS_createDevice=(...args)=>FS.createDevice(...args);FS.createPreloadedFile=FS_createPreloadedFile;FS.preloadFile=FS_preloadFile;FS.staticInit();{if(Module["noExitRuntime"])noExitRuntime=Module["noExitRuntime"];if(Module["preloadPlugins"])preloadPlugins=Module["preloadPlugins"];if(Module["print"])out=Module["print"];if(Module["printErr"])err=Module["printErr"];if(Module["wasmBinary"])wasmBinary=Module["wasmBinary"];if(Module["arguments"])arguments_=Module["arguments"];if(Module["thisProgram"])thisProgram=Module["thisProgram"];if(Module["preInit"]){if(typeof Module["preInit"]=="function")Module["preInit"]=[Module["preInit"]];while(Module["preInit"].length>0){Module["preInit"].shift()()}}}Module["addRunDependency"]=addRunDependency;Module["removeRunDependency"]=removeRunDependency;Module["ccall"]=ccall;Module["setValue"]=setValue;Module["getValue"]=getValue;Module["UTF8ToString"]=UTF8ToString;Module["stringToUTF8"]=stringToUTF8;Module["lengthBytesUTF8"]=lengthBytesUTF8;Module["FS_preloadFile"]=FS_preloadFile;Module["FS_unlink"]=FS_unlink;Module["FS_createPath"]=FS_createPath;Module["FS_createDevice"]=FS_createDevice;Module["FS_createDataFile"]=FS_createDataFile;Module["FS_createLazyFile"]=FS_createLazyFile;var ASM_CONSTS={1144448:()=>typeof wasmOffsetConverter!=="undefined",1144505:($0,$1,$2,$3,$4)=>{if(typeof Module=="undefined"||!Module.MountedFiles){return 1}let fileName=UTF8ToString(Number($0>>>0));if(fileName.startsWith("./")){fileName=fileName.substring(2)}const fileData=Module.MountedFiles.get(fileName);if(!fileData){return 2}const offset=Number($1>>>0);const length=Number($2>>>0);const dataIdOrBuffer=Number($3>>>0);const loadType=$4;if(offset+length>fileData.byteLength){return 3}try{const data=fileData.subarray(offset,offset+length);switch(loadType){case 0:HEAPU8.set(data,dataIdOrBuffer);break;case 1:if(Module.webgpuUploadExternalBuffer){Module.webgpuUploadExternalBuffer(dataIdOrBuffer,data)}else{Module.jsepUploadExternalBuffer(dataIdOrBuffer,data)}break;default:return 4}return 0}catch{return 4}}};function HaveOffsetConverter(){return typeof wasmOffsetConverter!=="undefined"}var _MyPrint,_CopyHeap,_SherpaOnnxCreateCircularBuffer,_SherpaOnnxDestroyCircularBuffer,_SherpaOnnxCircularBufferPush,_SherpaOnnxCircularBufferGet,_SherpaOnnxCircularBufferFree,_SherpaOnnxCircularBufferPop,_SherpaOnnxCircularBufferSize,_SherpaOnnxCircularBufferHead,_SherpaOnnxCircularBufferReset,_SherpaOnnxCreateVoiceActivityDetector,_SherpaOnnxDestroyVoiceActivityDetector,_SherpaOnnxVoiceActivityDetectorAcceptWaveform,_SherpaOnnxVoiceActivityDetectorEmpty,_SherpaOnnxVoiceActivityDetectorDetected,_SherpaOnnxVoiceActivityDetectorPop,_SherpaOnnxVoiceActivityDetectorClear,_SherpaOnnxVoiceActivityDetectorFront,_SherpaOnnxDestroySpeechSegment,_SherpaOnnxVoiceActivityDetectorReset,_SherpaOnnxVoiceActivityDetectorFlush,_SherpaOnnxFileExists,_emscripten_builtin_memalign,_malloc,_free,__emscripten_stack_restore,__emscripten_stack_alloc,_emscripten_stack_get_current,memory,__indirect_function_table,wasmMemory;function assignWasmExports(wasmExports){_MyPrint=Module["_MyPrint"]=wasmExports["P"];_CopyHeap=Module["_CopyHeap"]=wasmExports["Q"];_SherpaOnnxCreateCircularBuffer=Module["_SherpaOnnxCreateCircularBuffer"]=wasmExports["R"];_SherpaOnnxDestroyCircularBuffer=Module["_SherpaOnnxDestroyCircularBuffer"]=wasmExports["S"];_SherpaOnnxCircularBufferPush=Module["_SherpaOnnxCircularBufferPush"]=wasmExports["T"];_SherpaOnnxCircularBufferGet=Module["_SherpaOnnxCircularBufferGet"]=wasmExports["U"];_SherpaOnnxCircularBufferFree=Module["_SherpaOnnxCircularBufferFree"]=wasmExports["V"];_SherpaOnnxCircularBufferPop=Module["_SherpaOnnxCircularBufferPop"]=wasmExports["W"];_SherpaOnnxCircularBufferSize=Module["_SherpaOnnxCircularBufferSize"]=wasmExports["X"];_SherpaOnnxCircularBufferHead=Module["_SherpaOnnxCircularBufferHead"]=wasmExports["Y"];_SherpaOnnxCircularBufferReset=Module["_SherpaOnnxCircularBufferReset"]=wasmExports["Z"];_SherpaOnnxCreateVoiceActivityDetector=Module["_SherpaOnnxCreateVoiceActivityDetector"]=wasmExports["_"];_SherpaOnnxDestroyVoiceActivityDetector=Module["_SherpaOnnxDestroyVoiceActivityDetector"]=wasmExports["$"];_SherpaOnnxVoiceActivityDetectorAcceptWaveform=Module["_SherpaOnnxVoiceActivityDetectorAcceptWaveform"]=wasmExports["aa"];_SherpaOnnxVoiceActivityDetectorEmpty=Module["_SherpaOnnxVoiceActivityDetectorEmpty"]=wasmExports["ba"];_SherpaOnnxVoiceActivityDetectorDetected=Module["_SherpaOnnxVoiceActivityDetectorDetected"]=wasmExports["ca"];_SherpaOnnxVoiceActivityDetectorPop=Module["_SherpaOnnxVoiceActivityDetectorPop"]=wasmExports["da"];_SherpaOnnxVoiceActivityDetectorClear=Module["_SherpaOnnxVoiceActivityDetectorClear"]=wasmExports["ea"];_SherpaOnnxVoiceActivityDetectorFront=Module["_SherpaOnnxVoiceActivityDetectorFront"]=wasmExports["fa"];_SherpaOnnxDestroySpeechSegment=Module["_SherpaOnnxDestroySpeechSegment"]=wasmExports["ga"];_SherpaOnnxVoiceActivityDetectorReset=Module["_SherpaOnnxVoiceActivityDetectorReset"]=wasmExports["ha"];_SherpaOnnxVoiceActivityDetectorFlush=Module["_SherpaOnnxVoiceActivityDetectorFlush"]=wasmExports["ia"];_SherpaOnnxFileExists=Module["_SherpaOnnxFileExists"]=wasmExports["ja"];_emscripten_builtin_memalign=wasmExports["ka"];_malloc=Module["_malloc"]=wasmExports["la"];_free=Module["_free"]=wasmExports["ma"];__emscripten_stack_restore=wasmExports["na"];__emscripten_stack_alloc=wasmExports["oa"];_emscripten_stack_get_current=wasmExports["pa"];memory=wasmMemory=wasmExports["N"];__indirect_function_table=wasmExports["__indirect_function_table"]}var wasmImports={p:HaveOffsetConverter,a:___cxa_throw,b:___syscall_fcntl64,I:___syscall_fstat64,z:___syscall_getcwd,A:___syscall_getdents64,j:___syscall_ioctl,E:___syscall_lstat64,B:___syscall_mkdirat,G:___syscall_newfstatat,f:___syscall_openat,y:___syscall_readlinkat,w:___syscall_rmdir,H:___syscall_stat64,x:___syscall_unlinkat,u:__abort_js,s:__gmtime_js,t:__localtime_js,v:__mktime_js,C:__mmap_js,D:__munmap_js,k:__tzset_js,L:_clock_time_get,g:_emscripten_asm_const_int,K:_emscripten_date_now,h:_emscripten_errn,J:_emscripten_get_heap_max,c:_emscripten_get_now,o:_emscripten_pc_get_function,F:_emscripten_resize_heap,r:_emscripten_stack_snapshot,q:_emscripten_stack_unwind_buffer,l:_environ_get,m:_environ_sizes_get,d:_fd_close,i:_fd_read,M:_fd_seek,e:_fd_write,n:_proc_exit};function run(){if(runDependencies>0){dependenciesFulfilled=run;return}preRun();if(runDependencies>0){dependenciesFulfilled=run;return}function doRun(){Module["calledRun"]=true;if(ABORT)return;initRuntime();Module["onRuntimeInitialized"]?.();postRun()}if(Module["setStatus"]){Module["setStatus"]("Running...");setTimeout(()=>{setTimeout(()=>Module["setStatus"](""),1);doRun()},1)}else{doRun()}}var wasmExports;createWasm();run();

}

function __vani_run_se(Module){
var Module=typeof Module!="undefined"?Module:{};var ENVIRONMENT_IS_WEB=!!globalThis.window;var ENVIRONMENT_IS_WORKER=!!globalThis.WorkerGlobalScope;var ENVIRONMENT_IS_NODE=globalThis.process?.versions?.node&&globalThis.process?.type!="renderer";if(!Module["expectedDataFileDownloads"])Module["expectedDataFileDownloads"]=0;Module["expectedDataFileDownloads"]++;(()=>{var isPthread=typeof ENVIRONMENT_IS_PTHREAD!="undefined"&&ENVIRONMENT_IS_PTHREAD;var isWasmWorker=typeof ENVIRONMENT_IS_WASM_WORKER!="undefined"&&ENVIRONMENT_IS_WASM_WORKER;if(isPthread||isWasmWorker)return;var isNode=globalThis.process&&globalThis.process.versions&&globalThis.process.versions.node&&globalThis.process.type!="renderer";async function loadPackage(metadata){var PACKAGE_PATH="";if(typeof window==="object"){PACKAGE_PATH=window["encodeURIComponent"](window.location.pathname.substring(0,window.location.pathname.lastIndexOf("/"))+"/")}else if(typeof process==="undefined"&&typeof location!=="undefined"){PACKAGE_PATH=encodeURIComponent(location.pathname.substring(0,location.pathname.lastIndexOf("/"))+"/")}var PACKAGE_NAME="../../bin/sherpa-onnx-wasm-main-speech-enhancement.data";var REMOTE_PACKAGE_BASE="sherpa-onnx-wasm-main-speech-enhancement.data";var REMOTE_PACKAGE_NAME=Module["locateFile"]?Module["locateFile"](REMOTE_PACKAGE_BASE,""):REMOTE_PACKAGE_BASE;var REMOTE_PACKAGE_SIZE=metadata["remote_package_size"];async function fetchRemotePackage(packageName,packageSize){if(isNode){var contents=require("fs").readFileSync(packageName);return new Uint8Array(contents).buffer}if(!Module["dataFileDownloads"])Module["dataFileDownloads"]={};try{var response=await fetch(packageName)}catch(e){throw new Error(`Network Error: ${packageName}`,{e})}if(!response.ok){throw new Error(`${response.status}: ${response.url}`)}const chunks=[];const headers=response.headers;const total=Number(headers.get("Content-Length")||packageSize);let loaded=0;Module["setStatus"]&&Module["setStatus"]("Downloading data...");const reader=response.body.getReader();while(1){var{done,value}=await reader.read();if(done)break;chunks.push(value);loaded+=value.length;Module["dataFileDownloads"][packageName]={loaded,total};let totalLoaded=0;let totalSize=0;for(const download of Object.values(Module["dataFileDownloads"])){totalLoaded+=download.loaded;totalSize+=download.total}Module["setStatus"]&&Module["setStatus"](`Downloading data... (${totalLoaded}/${totalSize})`)}const packageData=new Uint8Array(chunks.map(c=>c.length).reduce((a,b)=>a+b,0));let offset=0;for(const chunk of chunks){packageData.set(chunk,offset);offset+=chunk.length}return packageData.buffer}var fetchPromise;var fetched=Module["getPreloadedPackage"]&&Module["getPreloadedPackage"](REMOTE_PACKAGE_NAME,REMOTE_PACKAGE_SIZE);if(!fetched){fetchPromise=fetchRemotePackage(REMOTE_PACKAGE_NAME,REMOTE_PACKAGE_SIZE)}async function runWithFS(Module){function assert(check,msg){if(!check)throw new Error(msg)}for(var file of metadata["files"]){var name=file["filename"];Module["addRunDependency"](`fp ${name}`)}async function processPackageData(arrayBuffer){assert(arrayBuffer,"Loading data file failed.");assert(arrayBuffer.constructor.name===ArrayBuffer.name,"bad input to processPackageData "+arrayBuffer.constructor.name);var byteArray=new Uint8Array(arrayBuffer);for(var file of metadata["files"]){var name=file["filename"];var data=byteArray.subarray(file["start"],file["end"]);Module["FS_createDataFile"](name,null,data,true,true,true);Module["removeRunDependency"](`fp ${name}`)}Module["removeRunDependency"]("datafile_../../bin/sherpa-onnx-wasm-main-speech-enhancement.data")}Module["addRunDependency"]("datafile_../../bin/sherpa-onnx-wasm-main-speech-enhancement.data");if(!Module["preloadResults"])Module["preloadResults"]={};Module["preloadResults"][PACKAGE_NAME]={fromCache:false};if(!fetched){fetched=await fetchPromise}processPackageData(fetched)}if(Module["calledRun"]){runWithFS(Module)}else{if(!Module["preRun"])Module["preRun"]=[];Module["preRun"].push(runWithFS)}}loadPackage({files:[{filename:"/README.md",start:0,end:1045},{filename:"/gtcrn.onnx",start:1045,end:536683}],remote_package_size:536683})})();var arguments_=[];var thisProgram="./this.program";var quit_=(status,toThrow)=>{throw toThrow};var _scriptName=globalThis.document?.currentScript?.src;if(typeof __filename!="undefined"){_scriptName=__filename}else if(ENVIRONMENT_IS_WORKER){_scriptName=self.location.href}var scriptDirectory="";function locateFile(path){if(Module["locateFile"]){return Module["locateFile"](path,scriptDirectory)}return scriptDirectory+path}var readAsync,readBinary;if(ENVIRONMENT_IS_NODE){var fs=require("fs");scriptDirectory=__dirname+"/";readBinary=filename=>{filename=isFileURI(filename)?new URL(filename):filename;var ret=fs.readFileSync(filename);return ret};readAsync=async(filename,binary=true)=>{filename=isFileURI(filename)?new URL(filename):filename;var ret=fs.readFileSync(filename,binary?undefined:"utf8");return ret};if(process.argv.length>1){thisProgram=process.argv[1].replace(/\\/g,"/")}arguments_=process.argv.slice(2);if(typeof module!="undefined"){module["exports"]=Module}quit_=(status,toThrow)=>{process.exitCode=status;throw toThrow}}else if(ENVIRONMENT_IS_WEB||ENVIRONMENT_IS_WORKER){try{scriptDirectory=new URL(".",_scriptName).href}catch{}{if(ENVIRONMENT_IS_WORKER){readBinary=url=>{var xhr=new XMLHttpRequest;xhr.open("GET",url,false);xhr.responseType="arraybuffer";xhr.send(null);return new Uint8Array(xhr.response)}}readAsync=async url=>{if(isFileURI(url)){return new Promise((resolve,reject)=>{var xhr=new XMLHttpRequest;xhr.open("GET",url,true);xhr.responseType="arraybuffer";xhr.onload=()=>{if(xhr.status==200||xhr.status==0&&xhr.response){resolve(xhr.response);return}reject(xhr.status)};xhr.onerror=reject;xhr.send(null)})}var response=await fetch(url,{credentials:"same-origin"});if(response.ok){return response.arrayBuffer()}throw new Error(response.status+" : "+response.url)}}}else{}var out=console.log.bind(console);var err=console.error.bind(console);var wasmBinary;var ABORT=false;var EXITSTATUS;var isFileURI=filename=>filename.startsWith("file://");var HEAP8,HEAPU8,HEAP16,HEAPU16,HEAP32,HEAPU32,HEAPF32,HEAPF64;var HEAP64,HEAPU64;var runtimeInitialized=false;function updateMemoryViews(){var b=wasmMemory.buffer;HEAP8=new Int8Array(b);Module["HEAP16"]=HEAP16=new Int16Array(b);Module["HEAPU8"]=HEAPU8=new Uint8Array(b);HEAPU16=new Uint16Array(b);Module["HEAP32"]=HEAP32=new Int32Array(b);Module["HEAPU32"]=HEAPU32=new Uint32Array(b);Module["HEAPF32"]=HEAPF32=new Float32Array(b);Module["HEAPF64"]=HEAPF64=new Float64Array(b);HEAP64=new BigInt64Array(b);HEAPU64=new BigUint64Array(b)}function preRun(){if(Module["preRun"]){if(typeof Module["preRun"]=="function")Module["preRun"]=[Module["preRun"]];while(Module["preRun"].length){addOnPreRun(Module["preRun"].shift())}}callRuntimeCallbacks(onPreRuns)}function initRuntime(){runtimeInitialized=true;if(!Module["noFSInit"]&&!FS.initialized)FS.init();TTY.init();wasmExports["P"]();FS.ignorePermissions=false}function postRun(){if(Module["postRun"]){if(typeof Module["postRun"]=="function")Module["postRun"]=[Module["postRun"]];while(Module["postRun"].length){addOnPostRun(Module["postRun"].shift())}}callRuntimeCallbacks(onPostRuns)}function abort(what){Module["onAbort"]?.(what);what="Aborted("+what+")";err(what);ABORT=true;what+=". Build with -sASSERTIONS for more info.";var e=new WebAssembly.RuntimeError(what);throw e}var wasmBinaryFile;function findWasmBinary(){return locateFile("sherpa-onnx-wasm-main-speech-enhancement.wasm")}function getBinarySync(file){if(file==wasmBinaryFile&&wasmBinary){return new Uint8Array(wasmBinary)}if(readBinary){return readBinary(file)}throw"both async and sync fetching of the wasm failed"}async function getWasmBinary(binaryFile){if(!wasmBinary){try{var response=await readAsync(binaryFile);return new Uint8Array(response)}catch{}}return getBinarySync(binaryFile)}async function instantiateArrayBuffer(binaryFile,imports){try{var binary=await getWasmBinary(binaryFile);var instance=await WebAssembly.instantiate(binary,imports);return instance}catch(reason){err(`failed to asynchronously prepare wasm: ${reason}`);abort(reason)}}async function instantiateAsync(binary,binaryFile,imports){if(!binary&&!isFileURI(binaryFile)&&!ENVIRONMENT_IS_NODE){try{var response=fetch(binaryFile,{credentials:"same-origin"});var instantiationResult=await WebAssembly.instantiateStreaming(response,imports);return instantiationResult}catch(reason){err(`wasm streaming compile failed: ${reason}`);err("falling back to ArrayBuffer instantiation")}}return instantiateArrayBuffer(binaryFile,imports)}function getWasmImports(){var imports={a:wasmImports};return imports}async function createWasm(){function receiveInstance(instance,module){wasmExports=instance.exports;assignWasmExports(wasmExports);updateMemoryViews();removeRunDependency("wasm-instantiate");return wasmExports}addRunDependency("wasm-instantiate");function receiveInstantiationResult(result){return receiveInstance(result["instance"])}var info=getWasmImports();if(Module["instantiateWasm"]){return new Promise((resolve,reject)=>{Module["instantiateWasm"](info,(inst,mod)=>{resolve(receiveInstance(inst,mod))})})}wasmBinaryFile??=findWasmBinary();var result=await instantiateAsync(wasmBinary,wasmBinaryFile,info);var exports=receiveInstantiationResult(result);return exports}class ExitStatus{name="ExitStatus";constructor(status){this.message=`Program terminated with exit(${status})`;this.status=status}}var callRuntimeCallbacks=callbacks=>{while(callbacks.length>0){callbacks.shift()(Module)}};var onPostRuns=[];var addOnPostRun=cb=>onPostRuns.push(cb);var onPreRuns=[];var addOnPreRun=cb=>onPreRuns.push(cb);var runDependencies=0;var dependenciesFulfilled=null;var removeRunDependency=id=>{runDependencies--;Module["monitorRunDependencies"]?.(runDependencies);if(runDependencies==0){if(dependenciesFulfilled){var callback=dependenciesFulfilled;dependenciesFulfilled=null;callback()}}};var addRunDependency=id=>{runDependencies++;Module["monitorRunDependencies"]?.(runDependencies)};function getValue(ptr,type="i8"){if(type.endsWith("*"))type="*";switch(type){case"i1":return HEAP8[ptr];case"i8":return HEAP8[ptr];case"i16":return HEAP16[ptr>>1];case"i32":return HEAP32[ptr>>2];case"i64":return HEAP64[ptr>>3];case"float":return HEAPF32[ptr>>2];case"double":return HEAPF64[ptr>>3];case"*":return HEAPU32[ptr>>2];default:abort(`invalid type for getValue: ${type}`)}}var noExitRuntime=true;function setValue(ptr,value,type="i8"){if(type.endsWith("*"))type="*";switch(type){case"i1":HEAP8[ptr]=value;break;case"i8":HEAP8[ptr]=value;break;case"i16":HEAP16[ptr>>1]=value;break;case"i32":HEAP32[ptr>>2]=value;break;case"i64":HEAP64[ptr>>3]=BigInt(value);break;case"float":HEAPF32[ptr>>2]=value;break;case"double":HEAPF64[ptr>>3]=value;break;case"*":HEAPU32[ptr>>2]=value;break;default:abort(`invalid type for setValue: ${type}`)}}var stackRestore=val=>__emscripten_stack_restore(val);var stackSave=()=>_emscripten_stack_get_current();class ExceptionInfo{constructor(excPtr){this.excPtr=excPtr;this.ptr=excPtr-24}set_type(type){HEAPU32[this.ptr+4>>2]=type}get_type(){return HEAPU32[this.ptr+4>>2]}set_destructor(destructor){HEAPU32[this.ptr+8>>2]=destructor}get_destructor(){return HEAPU32[this.ptr+8>>2]}set_caught(caught){caught=caught?1:0;HEAP8[this.ptr+12]=caught}get_caught(){return HEAP8[this.ptr+12]!=0}set_rethrown(rethrown){rethrown=rethrown?1:0;HEAP8[this.ptr+13]=rethrown}get_rethrown(){return HEAP8[this.ptr+13]!=0}init(type,destructor){this.set_adjusted_ptr(0);this.set_type(type);this.set_destructor(destructor)}set_adjusted_ptr(adjustedPtr){HEAPU32[this.ptr+16>>2]=adjustedPtr}get_adjusted_ptr(){return HEAPU32[this.ptr+16>>2]}}var exceptionLast=0;var uncaughtExceptionCount=0;var ___cxa_throw=(ptr,type,destructor)=>{var info=new ExceptionInfo(ptr);info.init(type,destructor);exceptionLast=ptr;uncaughtExceptionCount++;throw exceptionLast};var syscallGetVarargI=()=>{var ret=HEAP32[+SYSCALLS.varargs>>2];SYSCALLS.varargs+=4;return ret};var syscallGetVarargP=syscallGetVarargI;var PATH={isAbs:path=>path.charAt(0)==="/",splitPath:filename=>{var splitPathRe=/^(\/?|)([\s\S]*?)((?:\.{1,2}|[^\/]+?|)(\.[^.\/]*|))(?:[\/]*)$/;return splitPathRe.exec(filename).slice(1)},normalizeArray:(parts,allowAboveRoot)=>{var up=0;for(var i=parts.length-1;i>=0;i--){var last=parts[i];if(last==="."){parts.splice(i,1)}else if(last===".."){parts.splice(i,1);up++}else if(up){parts.splice(i,1);up--}}if(allowAboveRoot){for(;up;up--){parts.unshift("..")}}return parts},normalize:path=>{var isAbsolute=PATH.isAbs(path),trailingSlash=path.slice(-1)==="/";path=PATH.normalizeArray(path.split("/").filter(p=>!!p),!isAbsolute).join("/");if(!path&&!isAbsolute){path="."}if(path&&trailingSlash){path+="/"}return(isAbsolute?"/":"")+path},dirname:path=>{var result=PATH.splitPath(path),root=result[0],dir=result[1];if(!root&&!dir){return"."}if(dir){dir=dir.slice(0,-1)}return root+dir},basename:path=>path&&path.match(/([^\/]+|\/)\/*$/)[1],join:(...paths)=>PATH.normalize(paths.join("/")),join2:(l,r)=>PATH.normalize(l+"/"+r)};var initRandomFill=()=>{if(ENVIRONMENT_IS_NODE){var nodeCrypto=require("crypto");return view=>nodeCrypto.randomFillSync(view)}return view=>crypto.getRandomValues(view)};var randomFill=view=>{(randomFill=initRandomFill())(view)};var PATH_FS={resolve:(...args)=>{var resolvedPath="",resolvedAbsolute=false;for(var i=args.length-1;i>=-1&&!resolvedAbsolute;i--){var path=i>=0?args[i]:FS.cwd();if(typeof path!="string"){throw new TypeError("Arguments to path.resolve must be strings")}else if(!path){return""}resolvedPath=path+"/"+resolvedPath;resolvedAbsolute=PATH.isAbs(path)}resolvedPath=PATH.normalizeArray(resolvedPath.split("/").filter(p=>!!p),!resolvedAbsolute).join("/");return(resolvedAbsolute?"/":"")+resolvedPath||"."},relative:(from,to)=>{from=PATH_FS.resolve(from).slice(1);to=PATH_FS.resolve(to).slice(1);function trim(arr){var start=0;for(;start<arr.length;start++){if(arr[start]!=="")break}var end=arr.length-1;for(;end>=0;end--){if(arr[end]!=="")break}if(start>end)return[];return arr.slice(start,end-start+1)}var fromParts=trim(from.split("/"));var toParts=trim(to.split("/"));var length=Math.min(fromParts.length,toParts.length);var samePartsLength=length;for(var i=0;i<length;i++){if(fromParts[i]!==toParts[i]){samePartsLength=i;break}}var outputParts=[];for(var i=samePartsLength;i<fromParts.length;i++){outputParts.push("..")}outputParts=outputParts.concat(toParts.slice(samePartsLength));return outputParts.join("/")}};var UTF8Decoder=globalThis.TextDecoder&&new TextDecoder;var findStringEnd=(heapOrArray,idx,maxBytesToRead,ignoreNul)=>{var maxIdx=idx+maxBytesToRead;if(ignoreNul)return maxIdx;while(heapOrArray[idx]&&!(idx>=maxIdx))++idx;return idx};var UTF8ArrayToString=(heapOrArray,idx=0,maxBytesToRead,ignoreNul)=>{var endPtr=findStringEnd(heapOrArray,idx,maxBytesToRead,ignoreNul);if(endPtr-idx>16&&heapOrArray.buffer&&UTF8Decoder){return UTF8Decoder.decode(heapOrArray.subarray(idx,endPtr))}var str="";while(idx<endPtr){var u0=heapOrArray[idx++];if(!(u0&128)){str+=String.fromCharCode(u0);continue}var u1=heapOrArray[idx++]&63;if((u0&224)==192){str+=String.fromCharCode((u0&31)<<6|u1);continue}var u2=heapOrArray[idx++]&63;if((u0&240)==224){u0=(u0&15)<<12|u1<<6|u2}else{u0=(u0&7)<<18|u1<<12|u2<<6|heapOrArray[idx++]&63}if(u0<65536){str+=String.fromCharCode(u0)}else{var ch=u0-65536;str+=String.fromCharCode(55296|ch>>10,56320|ch&1023)}}return str};var FS_stdin_getChar_buffer=[];var lengthBytesUTF8=str=>{var len=0;for(var i=0;i<str.length;++i){var c=str.charCodeAt(i);if(c<=127){len++}else if(c<=2047){len+=2}else if(c>=55296&&c<=57343){len+=4;++i}else{len+=3}}return len};var stringToUTF8Array=(str,heap,outIdx,maxBytesToWrite)=>{if(!(maxBytesToWrite>0))return 0;var startIdx=outIdx;var endIdx=outIdx+maxBytesToWrite-1;for(var i=0;i<str.length;++i){var u=str.codePointAt(i);if(u<=127){if(outIdx>=endIdx)break;heap[outIdx++]=u}else if(u<=2047){if(outIdx+1>=endIdx)break;heap[outIdx++]=192|u>>6;heap[outIdx++]=128|u&63}else if(u<=65535){if(outIdx+2>=endIdx)break;heap[outIdx++]=224|u>>12;heap[outIdx++]=128|u>>6&63;heap[outIdx++]=128|u&63}else{if(outIdx+3>=endIdx)break;heap[outIdx++]=240|u>>18;heap[outIdx++]=128|u>>12&63;heap[outIdx++]=128|u>>6&63;heap[outIdx++]=128|u&63;i++}}heap[outIdx]=0;return outIdx-startIdx};var intArrayFromString=(stringy,dontAddNull,length)=>{var len=length>0?length:lengthBytesUTF8(stringy)+1;var u8array=new Array(len);var numBytesWritten=stringToUTF8Array(stringy,u8array,0,u8array.length);if(dontAddNull)u8array.length=numBytesWritten;return u8array};var FS_stdin_getChar=()=>{if(!FS_stdin_getChar_buffer.length){var result=null;if(ENVIRONMENT_IS_NODE){var BUFSIZE=256;var buf=Buffer.alloc(BUFSIZE);var bytesRead=0;var fd=process.stdin.fd;try{bytesRead=fs.readSync(fd,buf,0,BUFSIZE)}catch(e){if(e.toString().includes("EOF"))bytesRead=0;else throw e}if(bytesRead>0){result=buf.slice(0,bytesRead).toString("utf-8")}}else if(globalThis.window?.prompt){result=window.prompt("Input: ");if(result!==null){result+="\n"}}else{}if(!result){return null}FS_stdin_getChar_buffer=intArrayFromString(result,true)}return FS_stdin_getChar_buffer.shift()};var TTY={ttys:[],init(){},shutdown(){},register(dev,ops){TTY.ttys[dev]={input:[],output:[],ops};FS.registerDevice(dev,TTY.stream_ops)},stream_ops:{open(stream){var tty=TTY.ttys[stream.node.rdev];if(!tty){throw new FS.ErrnoError(43)}stream.tty=tty;stream.seekable=false},close(stream){stream.tty.ops.fsync(stream.tty)},fsync(stream){stream.tty.ops.fsync(stream.tty)},read(stream,buffer,offset,length,pos){if(!stream.tty||!stream.tty.ops.get_char){throw new FS.ErrnoError(60)}var bytesRead=0;for(var i=0;i<length;i++){var result;try{result=stream.tty.ops.get_char(stream.tty)}catch(e){throw new FS.ErrnoError(29)}if(result===undefined&&bytesRead===0){throw new FS.ErrnoError(6)}if(result===null||result===undefined)break;bytesRead++;buffer[offset+i]=result}if(bytesRead){stream.node.atime=Date.now()}return bytesRead},write(stream,buffer,offset,length,pos){if(!stream.tty||!stream.tty.ops.put_char){throw new FS.ErrnoError(60)}try{for(var i=0;i<length;i++){stream.tty.ops.put_char(stream.tty,buffer[offset+i])}}catch(e){throw new FS.ErrnoError(29)}if(length){stream.node.mtime=stream.node.ctime=Date.now()}return i}},default_tty_ops:{get_char(tty){return FS_stdin_getChar()},put_char(tty,val){if(val===null||val===10){out(UTF8ArrayToString(tty.output));tty.output=[]}else{if(val!=0)tty.output.push(val)}},fsync(tty){if(tty.output?.length>0){out(UTF8ArrayToString(tty.output));tty.output=[]}},ioctl_tcgets(tty){return{c_iflag:25856,c_oflag:5,c_cflag:191,c_lflag:35387,c_cc:[3,28,127,21,4,0,1,0,17,19,26,0,18,15,23,22,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]}},ioctl_tcsets(tty,optional_actions,data){return 0},ioctl_tiocgwinsz(tty){return[24,80]}},default_tty1_ops:{put_char(tty,val){if(val===null||val===10){err(UTF8ArrayToString(tty.output));tty.output=[]}else{if(val!=0)tty.output.push(val)}},fsync(tty){if(tty.output?.length>0){err(UTF8ArrayToString(tty.output));tty.output=[]}}}};var zeroMemory=(ptr,size)=>HEAPU8.fill(0,ptr,ptr+size);var alignMemory=(size,alignment)=>Math.ceil(size/alignment)*alignment;var mmapAlloc=size=>{size=alignMemory(size,65536);var ptr=_emscripten_builtin_memalign(65536,size);if(ptr)zeroMemory(ptr,size);return ptr};var MEMFS={ops_table:null,mount(mount){return MEMFS.createNode(null,"/",16895,0)},createNode(parent,name,mode,dev){if(FS.isBlkdev(mode)||FS.isFIFO(mode)){throw new FS.ErrnoError(63)}MEMFS.ops_table||={dir:{node:{getattr:MEMFS.node_ops.getattr,setattr:MEMFS.node_ops.setattr,lookup:MEMFS.node_ops.lookup,mknod:MEMFS.node_ops.mknod,rename:MEMFS.node_ops.rename,unlink:MEMFS.node_ops.unlink,rmdir:MEMFS.node_ops.rmdir,readdir:MEMFS.node_ops.readdir,symlink:MEMFS.node_ops.symlink},stream:{llseek:MEMFS.stream_ops.llseek}},file:{node:{getattr:MEMFS.node_ops.getattr,setattr:MEMFS.node_ops.setattr},stream:{llseek:MEMFS.stream_ops.llseek,read:MEMFS.stream_ops.read,write:MEMFS.stream_ops.write,mmap:MEMFS.stream_ops.mmap,msync:MEMFS.stream_ops.msync}},link:{node:{getattr:MEMFS.node_ops.getattr,setattr:MEMFS.node_ops.setattr,readlink:MEMFS.node_ops.readlink},stream:{}},chrdev:{node:{getattr:MEMFS.node_ops.getattr,setattr:MEMFS.node_ops.setattr},stream:FS.chrdev_stream_ops}};var node=FS.createNode(parent,name,mode,dev);if(FS.isDir(node.mode)){node.node_ops=MEMFS.ops_table.dir.node;node.stream_ops=MEMFS.ops_table.dir.stream;node.contents={}}else if(FS.isFile(node.mode)){node.node_ops=MEMFS.ops_table.file.node;node.stream_ops=MEMFS.ops_table.file.stream;node.usedBytes=0;node.contents=null}else if(FS.isLink(node.mode)){node.node_ops=MEMFS.ops_table.link.node;node.stream_ops=MEMFS.ops_table.link.stream}else if(FS.isChrdev(node.mode)){node.node_ops=MEMFS.ops_table.chrdev.node;node.stream_ops=MEMFS.ops_table.chrdev.stream}node.atime=node.mtime=node.ctime=Date.now();if(parent){parent.contents[name]=node;parent.atime=parent.mtime=parent.ctime=node.atime}return node},getFileDataAsTypedArray(node){if(!node.contents)return new Uint8Array(0);if(node.contents.subarray)return node.contents.subarray(0,node.usedBytes);return new Uint8Array(node.contents)},expandFileStorage(node,newCapacity){var prevCapacity=node.contents?node.contents.length:0;if(prevCapacity>=newCapacity)return;var CAPACITY_DOUBLING_MAX=1024*1024;newCapacity=Math.max(newCapacity,prevCapacity*(prevCapacity<CAPACITY_DOUBLING_MAX?2:1.125)>>>0);if(prevCapacity!=0)newCapacity=Math.max(newCapacity,256);var oldContents=node.contents;node.contents=new Uint8Array(newCapacity);if(node.usedBytes>0)node.contents.set(oldContents.subarray(0,node.usedBytes),0)},resizeFileStorage(node,newSize){if(node.usedBytes==newSize)return;if(newSize==0){node.contents=null;node.usedBytes=0}else{var oldContents=node.contents;node.contents=new Uint8Array(newSize);if(oldContents){node.contents.set(oldContents.subarray(0,Math.min(newSize,node.usedBytes)))}node.usedBytes=newSize}},node_ops:{getattr(node){var attr={};attr.dev=FS.isChrdev(node.mode)?node.id:1;attr.ino=node.id;attr.mode=node.mode;attr.nlink=1;attr.uid=0;attr.gid=0;attr.rdev=node.rdev;if(FS.isDir(node.mode)){attr.size=4096}else if(FS.isFile(node.mode)){attr.size=node.usedBytes}else if(FS.isLink(node.mode)){attr.size=node.link.length}else{attr.size=0}attr.atime=new Date(node.atime);attr.mtime=new Date(node.mtime);attr.ctime=new Date(node.ctime);attr.blksize=4096;attr.blocks=Math.ceil(attr.size/attr.blksize);return attr},setattr(node,attr){for(const key of["mode","atime","mtime","ctime"]){if(attr[key]!=null){node[key]=attr[key]}}if(attr.size!==undefined){MEMFS.resizeFileStorage(node,attr.size)}},lookup(parent,name){if(!MEMFS.doesNotExistError){MEMFS.doesNotExistError=new FS.ErrnoError(44);MEMFS.doesNotExistError.stack="<generic error, no stack>"}throw MEMFS.doesNotExistError},mknod(parent,name,mode,dev){return MEMFS.createNode(parent,name,mode,dev)},rename(old_node,new_dir,new_name){var new_node;try{new_node=FS.lookupNode(new_dir,new_name)}catch(e){}if(new_node){if(FS.isDir(old_node.mode)){for(var i in new_node.contents){throw new FS.ErrnoError(55)}}FS.hashRemoveNode(new_node)}delete old_node.parent.contents[old_node.name];new_dir.contents[new_name]=old_node;old_node.name=new_name;new_dir.ctime=new_dir.mtime=old_node.parent.ctime=old_node.parent.mtime=Date.now()},unlink(parent,name){delete parent.contents[name];parent.ctime=parent.mtime=Date.now()},rmdir(parent,name){var node=FS.lookupNode(parent,name);for(var i in node.contents){throw new FS.ErrnoError(55)}delete parent.contents[name];parent.ctime=parent.mtime=Date.now()},readdir(node){return[".","..",...Object.keys(node.contents)]},symlink(parent,newname,oldpath){var node=MEMFS.createNode(parent,newname,511|40960,0);node.link=oldpath;return node},readlink(node){if(!FS.isLink(node.mode)){throw new FS.ErrnoError(28)}return node.link}},stream_ops:{read(stream,buffer,offset,length,position){var contents=stream.node.contents;if(position>=stream.node.usedBytes)return 0;var size=Math.min(stream.node.usedBytes-position,length);if(size>8&&contents.subarray){buffer.set(contents.subarray(position,position+size),offset)}else{for(var i=0;i<size;i++)buffer[offset+i]=contents[position+i]}return size},write(stream,buffer,offset,length,position,canOwn){if(buffer.buffer===HEAP8.buffer){canOwn=false}if(!length)return 0;var node=stream.node;node.mtime=node.ctime=Date.now();if(buffer.subarray&&(!node.contents||node.contents.subarray)){if(canOwn){node.contents=buffer.subarray(offset,offset+length);node.usedBytes=length;return length}else if(node.usedBytes===0&&position===0){node.contents=buffer.slice(offset,offset+length);node.usedBytes=length;return length}else if(position+length<=node.usedBytes){node.contents.set(buffer.subarray(offset,offset+length),position);return length}}MEMFS.expandFileStorage(node,position+length);if(node.contents.subarray&&buffer.subarray){node.contents.set(buffer.subarray(offset,offset+length),position)}else{for(var i=0;i<length;i++){node.contents[position+i]=buffer[offset+i]}}node.usedBytes=Math.max(node.usedBytes,position+length);return length},llseek(stream,offset,whence){var position=offset;if(whence===1){position+=stream.position}else if(whence===2){if(FS.isFile(stream.node.mode)){position+=stream.node.usedBytes}}if(position<0){throw new FS.ErrnoError(28)}return position},mmap(stream,length,position,prot,flags){if(!FS.isFile(stream.node.mode)){throw new FS.ErrnoError(43)}var ptr;var allocated;var contents=stream.node.contents;if(!(flags&2)&&contents&&contents.buffer===HEAP8.buffer){allocated=false;ptr=contents.byteOffset}else{allocated=true;ptr=mmapAlloc(length);if(!ptr){throw new FS.ErrnoError(48)}if(contents){if(position>0||position+length<contents.length){if(contents.subarray){contents=contents.subarray(position,position+length)}else{contents=Array.prototype.slice.call(contents,position,position+length)}}HEAP8.set(contents,ptr)}}return{ptr,allocated}},msync(stream,buffer,offset,length,mmapFlags){MEMFS.stream_ops.write(stream,buffer,0,length,offset,false);return 0}}};var FS_modeStringToFlags=str=>{var flagModes={r:0,"r+":2,w:512|64|1,"w+":512|64|2,a:1024|64|1,"a+":1024|64|2};var flags=flagModes[str];if(typeof flags=="undefined"){throw new Error(`Unknown file open mode: ${str}`)}return flags};var FS_getMode=(canRead,canWrite)=>{var mode=0;if(canRead)mode|=292|73;if(canWrite)mode|=146;return mode};var asyncLoad=async url=>{var arrayBuffer=await readAsync(url);return new Uint8Array(arrayBuffer)};var FS_createDataFile=(...args)=>FS.createDataFile(...args);var getUniqueRunDependency=id=>id;var preloadPlugins=[];var FS_handledByPreloadPlugin=async(byteArray,fullname)=>{if(typeof Browser!="undefined")Browser.init();for(var plugin of preloadPlugins){if(plugin["canHandle"](fullname)){return plugin["handle"](byteArray,fullname)}}return byteArray};var FS_preloadFile=async(parent,name,url,canRead,canWrite,dontCreateFile,canOwn,preFinish)=>{var fullname=name?PATH_FS.resolve(PATH.join2(parent,name)):parent;var dep=getUniqueRunDependency(`cp ${fullname}`);addRunDependency(dep);try{var byteArray=url;if(typeof url=="string"){byteArray=await asyncLoad(url)}byteArray=await FS_handledByPreloadPlugin(byteArray,fullname);preFinish?.();if(!dontCreateFile){FS_createDataFile(parent,name,byteArray,canRead,canWrite,canOwn)}}finally{removeRunDependency(dep)}};var FS_createPreloadedFile=(parent,name,url,canRead,canWrite,onload,onerror,dontCreateFile,canOwn,preFinish)=>{FS_preloadFile(parent,name,url,canRead,canWrite,dontCreateFile,canOwn,preFinish).then(onload).catch(onerror)};var FS={root:null,mounts:[],devices:{},streams:[],nextInode:1,nameTable:null,currentPath:"/",initialized:false,ignorePermissions:true,filesystems:null,syncFSRequests:0,readFiles:{},ErrnoError:class{name="ErrnoError";constructor(errno){this.errno=errno}},FSStream:class{shared={};get object(){return this.node}set object(val){this.node=val}get isRead(){return(this.flags&2097155)!==1}get isWrite(){return(this.flags&2097155)!==0}get isAppend(){return this.flags&1024}get flags(){return this.shared.flags}set flags(val){this.shared.flags=val}get position(){return this.shared.position}set position(val){this.shared.position=val}},FSNode:class{node_ops={};stream_ops={};readMode=292|73;writeMode=146;mounted=null;constructor(parent,name,mode,rdev){if(!parent){parent=this}this.parent=parent;this.mount=parent.mount;this.id=FS.nextInode++;this.name=name;this.mode=mode;this.rdev=rdev;this.atime=this.mtime=this.ctime=Date.now()}get read(){return(this.mode&this.readMode)===this.readMode}set read(val){val?this.mode|=this.readMode:this.mode&=~this.readMode}get write(){return(this.mode&this.writeMode)===this.writeMode}set write(val){val?this.mode|=this.writeMode:this.mode&=~this.writeMode}get isFolder(){return FS.isDir(this.mode)}get isDevice(){return FS.isChrdev(this.mode)}},lookupPath(path,opts={}){if(!path){throw new FS.ErrnoError(44)}opts.follow_mount??=true;if(!PATH.isAbs(path)){path=FS.cwd()+"/"+path}linkloop:for(var nlinks=0;nlinks<40;nlinks++){var parts=path.split("/").filter(p=>!!p);var current=FS.root;var current_path="/";for(var i=0;i<parts.length;i++){var islast=i===parts.length-1;if(islast&&opts.parent){break}if(parts[i]==="."){continue}if(parts[i]===".."){current_path=PATH.dirname(current_path);if(FS.isRoot(current)){path=current_path+"/"+parts.slice(i+1).join("/");nlinks--;continue linkloop}else{current=current.parent}continue}current_path=PATH.join2(current_path,parts[i]);try{current=FS.lookupNode(current,parts[i])}catch(e){if(e?.errno===44&&islast&&opts.noent_okay){return{path:current_path}}throw e}if(FS.isMountpoint(current)&&(!islast||opts.follow_mount)){current=current.mounted.root}if(FS.isLink(current.mode)&&(!islast||opts.follow)){if(!current.node_ops.readlink){throw new FS.ErrnoError(52)}var link=current.node_ops.readlink(current);if(!PATH.isAbs(link)){link=PATH.dirname(current_path)+"/"+link}path=link+"/"+parts.slice(i+1).join("/");continue linkloop}}return{path:current_path,node:current}}throw new FS.ErrnoError(32)},getPath(node){var path;while(true){if(FS.isRoot(node)){var mount=node.mount.mountpoint;if(!path)return mount;return mount[mount.length-1]!=="/"?`${mount}/${path}`:mount+path}path=path?`${node.name}/${path}`:node.name;node=node.parent}},hashName(parentid,name){var hash=0;for(var i=0;i<name.length;i++){hash=(hash<<5)-hash+name.charCodeAt(i)|0}return(parentid+hash>>>0)%FS.nameTable.length},hashAddNode(node){var hash=FS.hashName(node.parent.id,node.name);node.name_next=FS.nameTable[hash];FS.nameTable[hash]=node},hashRemoveNode(node){var hash=FS.hashName(node.parent.id,node.name);if(FS.nameTable[hash]===node){FS.nameTable[hash]=node.name_next}else{var current=FS.nameTable[hash];while(current){if(current.name_next===node){current.name_next=node.name_next;break}current=current.name_next}}},lookupNode(parent,name){var errCode=FS.mayLookup(parent);if(errCode){throw new FS.ErrnoError(errCode)}var hash=FS.hashName(parent.id,name);for(var node=FS.nameTable[hash];node;node=node.name_next){var nodeName=node.name;if(node.parent.id===parent.id&&nodeName===name){return node}}return FS.lookup(parent,name)},createNode(parent,name,mode,rdev){var node=new FS.FSNode(parent,name,mode,rdev);FS.hashAddNode(node);return node},destroyNode(node){FS.hashRemoveNode(node)},isRoot(node){return node===node.parent},isMountpoint(node){return!!node.mounted},isFile(mode){return(mode&61440)===32768},isDir(mode){return(mode&61440)===16384},isLink(mode){return(mode&61440)===40960},isChrdev(mode){return(mode&61440)===8192},isBlkdev(mode){return(mode&61440)===24576},isFIFO(mode){return(mode&61440)===4096},isSocket(mode){return(mode&49152)===49152},flagsToPermissionString(flag){var perms=["r","w","rw"][flag&3];if(flag&512){perms+="w"}return perms},nodePermissions(node,perms){if(FS.ignorePermissions){return 0}if(perms.includes("r")&&!(node.mode&292)){return 2}else if(perms.includes("w")&&!(node.mode&146)){return 2}else if(perms.includes("x")&&!(node.mode&73)){return 2}return 0},mayLookup(dir){if(!FS.isDir(dir.mode))return 54;var errCode=FS.nodePermissions(dir,"x");if(errCode)return errCode;if(!dir.node_ops.lookup)return 2;return 0},mayCreate(dir,name){if(!FS.isDir(dir.mode)){return 54}try{var node=FS.lookupNode(dir,name);return 20}catch(e){}return FS.nodePermissions(dir,"wx")},mayDelete(dir,name,isdir){var node;try{node=FS.lookupNode(dir,name)}catch(e){return e.errno}var errCode=FS.nodePermissions(dir,"wx");if(errCode){return errCode}if(isdir){if(!FS.isDir(node.mode)){return 54}if(FS.isRoot(node)||FS.getPath(node)===FS.cwd()){return 10}}else{if(FS.isDir(node.mode)){return 31}}return 0},mayOpen(node,flags){if(!node){return 44}if(FS.isLink(node.mode)){return 32}else if(FS.isDir(node.mode)){if(FS.flagsToPermissionString(flags)!=="r"||flags&(512|64)){return 31}}return FS.nodePermissions(node,FS.flagsToPermissionString(flags))},checkOpExists(op,err){if(!op){throw new FS.ErrnoError(err)}return op},MAX_OPEN_FDS:4096,nextfd(){for(var fd=0;fd<=FS.MAX_OPEN_FDS;fd++){if(!FS.streams[fd]){return fd}}throw new FS.ErrnoError(33)},getStreamChecked(fd){var stream=FS.getStream(fd);if(!stream){throw new FS.ErrnoError(8)}return stream},getStream:fd=>FS.streams[fd],createStream(stream,fd=-1){stream=Object.assign(new FS.FSStream,stream);if(fd==-1){fd=FS.nextfd()}stream.fd=fd;FS.streams[fd]=stream;return stream},closeStream(fd){FS.streams[fd]=null},dupStream(origStream,fd=-1){var stream=FS.createStream(origStream,fd);stream.stream_ops?.dup?.(stream);return stream},doSetAttr(stream,node,attr){var setattr=stream?.stream_ops.setattr;var arg=setattr?stream:node;setattr??=node.node_ops.setattr;FS.checkOpExists(setattr,63);setattr(arg,attr)},chrdev_stream_ops:{open(stream){var device=FS.getDevice(stream.node.rdev);stream.stream_ops=device.stream_ops;stream.stream_ops.open?.(stream)},llseek(){throw new FS.ErrnoError(70)}},major:dev=>dev>>8,minor:dev=>dev&255,makedev:(ma,mi)=>ma<<8|mi,registerDevice(dev,ops){FS.devices[dev]={stream_ops:ops}},getDevice:dev=>FS.devices[dev],getMounts(mount){var mounts=[];var check=[mount];while(check.length){var m=check.pop();mounts.push(m);check.push(...m.mounts)}return mounts},syncfs(populate,callback){if(typeof populate=="function"){callback=populate;populate=false}FS.syncFSRequests++;if(FS.syncFSRequests>1){err(`warning: ${FS.syncFSRequests} FS.syncfs operations in flight at once, probably just doing extra work`)}var mounts=FS.getMounts(FS.root.mount);var completed=0;function doCallback(errCode){FS.syncFSRequests--;return callback(errCode)}function done(errCode){if(errCode){if(!done.errored){done.errored=true;return doCallback(errCode)}return}if(++completed>=mounts.length){doCallback(null)}}for(var mount of mounts){if(mount.type.syncfs){mount.type.syncfs(mount,populate,done)}else{done(null)}}},mount(type,opts,mountpoint){var root=mountpoint==="/";var pseudo=!mountpoint;var node;if(root&&FS.root){throw new FS.ErrnoError(10)}else if(!root&&!pseudo){var lookup=FS.lookupPath(mountpoint,{follow_mount:false});mountpoint=lookup.path;node=lookup.node;if(FS.isMountpoint(node)){throw new FS.ErrnoError(10)}if(!FS.isDir(node.mode)){throw new FS.ErrnoError(54)}}var mount={type,opts,mountpoint,mounts:[]};var mountRoot=type.mount(mount);mountRoot.mount=mount;mount.root=mountRoot;if(root){FS.root=mountRoot}else if(node){node.mounted=mount;if(node.mount){node.mount.mounts.push(mount)}}return mountRoot},unmount(mountpoint){var lookup=FS.lookupPath(mountpoint,{follow_mount:false});if(!FS.isMountpoint(lookup.node)){throw new FS.ErrnoError(28)}var node=lookup.node;var mount=node.mounted;var mounts=FS.getMounts(mount);for(var[hash,current]of Object.entries(FS.nameTable)){while(current){var next=current.name_next;if(mounts.includes(current.mount)){FS.destroyNode(current)}current=next}}node.mounted=null;var idx=node.mount.mounts.indexOf(mount);node.mount.mounts.splice(idx,1)},lookup(parent,name){return parent.node_ops.lookup(parent,name)},mknod(path,mode,dev){var lookup=FS.lookupPath(path,{parent:true});var parent=lookup.node;var name=PATH.basename(path);if(!name){throw new FS.ErrnoError(28)}if(name==="."||name===".."){throw new FS.ErrnoError(20)}var errCode=FS.mayCreate(parent,name);if(errCode){throw new FS.ErrnoError(errCode)}if(!parent.node_ops.mknod){throw new FS.ErrnoError(63)}return parent.node_ops.mknod(parent,name,mode,dev)},statfs(path){return FS.statfsNode(FS.lookupPath(path,{follow:true}).node)},statfsStream(stream){return FS.statfsNode(stream.node)},statfsNode(node){var rtn={bsize:4096,frsize:4096,blocks:1e6,bfree:5e5,bavail:5e5,files:FS.nextInode,ffree:FS.nextInode-1,fsid:42,flags:2,namelen:255};if(node.node_ops.statfs){Object.assign(rtn,node.node_ops.statfs(node.mount.opts.root))}return rtn},create(path,mode=438){mode&=4095;mode|=32768;return FS.mknod(path,mode,0)},mkdir(path,mode=511){mode&=511|512;mode|=16384;return FS.mknod(path,mode,0)},mkdirTree(path,mode){var dirs=path.split("/");var d="";for(var dir of dirs){if(!dir)continue;if(d||PATH.isAbs(path))d+="/";d+=dir;try{FS.mkdir(d,mode)}catch(e){if(e.errno!=20)throw e}}},mkdev(path,mode,dev){if(typeof dev=="undefined"){dev=mode;mode=438}mode|=8192;return FS.mknod(path,mode,dev)},symlink(oldpath,newpath){if(!PATH_FS.resolve(oldpath)){throw new FS.ErrnoError(44)}var lookup=FS.lookupPath(newpath,{parent:true});var parent=lookup.node;if(!parent){throw new FS.ErrnoError(44)}var newname=PATH.basename(newpath);var errCode=FS.mayCreate(parent,newname);if(errCode){throw new FS.ErrnoError(errCode)}if(!parent.node_ops.symlink){throw new FS.ErrnoError(63)}return parent.node_ops.symlink(parent,newname,oldpath)},rename(old_path,new_path){var old_dirname=PATH.dirname(old_path);var new_dirname=PATH.dirname(new_path);var old_name=PATH.basename(old_path);var new_name=PATH.basename(new_path);var lookup,old_dir,new_dir;lookup=FS.lookupPath(old_path,{parent:true});old_dir=lookup.node;lookup=FS.lookupPath(new_path,{parent:true});new_dir=lookup.node;if(!old_dir||!new_dir)throw new FS.ErrnoError(44);if(old_dir.mount!==new_dir.mount){throw new FS.ErrnoError(75)}var old_node=FS.lookupNode(old_dir,old_name);var relative=PATH_FS.relative(old_path,new_dirname);if(relative.charAt(0)!=="."){throw new FS.ErrnoError(28)}relative=PATH_FS.relative(new_path,old_dirname);if(relative.charAt(0)!=="."){throw new FS.ErrnoError(55)}var new_node;try{new_node=FS.lookupNode(new_dir,new_name)}catch(e){}if(old_node===new_node){return}var isdir=FS.isDir(old_node.mode);var errCode=FS.mayDelete(old_dir,old_name,isdir);if(errCode){throw new FS.ErrnoError(errCode)}errCode=new_node?FS.mayDelete(new_dir,new_name,isdir):FS.mayCreate(new_dir,new_name);if(errCode){throw new FS.ErrnoError(errCode)}if(!old_dir.node_ops.rename){throw new FS.ErrnoError(63)}if(FS.isMountpoint(old_node)||new_node&&FS.isMountpoint(new_node)){throw new FS.ErrnoError(10)}if(new_dir!==old_dir){errCode=FS.nodePermissions(old_dir,"w");if(errCode){throw new FS.ErrnoError(errCode)}}FS.hashRemoveNode(old_node);try{old_dir.node_ops.rename(old_node,new_dir,new_name);old_node.parent=new_dir}catch(e){throw e}finally{FS.hashAddNode(old_node)}},rmdir(path){var lookup=FS.lookupPath(path,{parent:true});var parent=lookup.node;var name=PATH.basename(path);var node=FS.lookupNode(parent,name);var errCode=FS.mayDelete(parent,name,true);if(errCode){throw new FS.ErrnoError(errCode)}if(!parent.node_ops.rmdir){throw new FS.ErrnoError(63)}if(FS.isMountpoint(node)){throw new FS.ErrnoError(10)}parent.node_ops.rmdir(parent,name);FS.destroyNode(node)},readdir(path){var lookup=FS.lookupPath(path,{follow:true});var node=lookup.node;var readdir=FS.checkOpExists(node.node_ops.readdir,54);return readdir(node)},unlink(path){var lookup=FS.lookupPath(path,{parent:true});var parent=lookup.node;if(!parent){throw new FS.ErrnoError(44)}var name=PATH.basename(path);var node=FS.lookupNode(parent,name);var errCode=FS.mayDelete(parent,name,false);if(errCode){throw new FS.ErrnoError(errCode)}if(!parent.node_ops.unlink){throw new FS.ErrnoError(63)}if(FS.isMountpoint(node)){throw new FS.ErrnoError(10)}parent.node_ops.unlink(parent,name);FS.destroyNode(node)},readlink(path){var lookup=FS.lookupPath(path);var link=lookup.node;if(!link){throw new FS.ErrnoError(44)}if(!link.node_ops.readlink){throw new FS.ErrnoError(28)}return link.node_ops.readlink(link)},stat(path,dontFollow){var lookup=FS.lookupPath(path,{follow:!dontFollow});var node=lookup.node;var getattr=FS.checkOpExists(node.node_ops.getattr,63);return getattr(node)},fstat(fd){var stream=FS.getStreamChecked(fd);var node=stream.node;var getattr=stream.stream_ops.getattr;var arg=getattr?stream:node;getattr??=node.node_ops.getattr;FS.checkOpExists(getattr,63);return getattr(arg)},lstat(path){return FS.stat(path,true)},doChmod(stream,node,mode,dontFollow){FS.doSetAttr(stream,node,{mode:mode&4095|node.mode&~4095,ctime:Date.now(),dontFollow})},chmod(path,mode,dontFollow){var node;if(typeof path=="string"){var lookup=FS.lookupPath(path,{follow:!dontFollow});node=lookup.node}else{node=path}FS.doChmod(null,node,mode,dontFollow)},lchmod(path,mode){FS.chmod(path,mode,true)},fchmod(fd,mode){var stream=FS.getStreamChecked(fd);FS.doChmod(stream,stream.node,mode,false)},doChown(stream,node,dontFollow){FS.doSetAttr(stream,node,{timestamp:Date.now(),dontFollow})},chown(path,uid,gid,dontFollow){var node;if(typeof path=="string"){var lookup=FS.lookupPath(path,{follow:!dontFollow});node=lookup.node}else{node=path}FS.doChown(null,node,dontFollow)},lchown(path,uid,gid){FS.chown(path,uid,gid,true)},fchown(fd,uid,gid){var stream=FS.getStreamChecked(fd);FS.doChown(stream,stream.node,false)},doTruncate(stream,node,len){if(FS.isDir(node.mode)){throw new FS.ErrnoError(31)}if(!FS.isFile(node.mode)){throw new FS.ErrnoError(28)}var errCode=FS.nodePermissions(node,"w");if(errCode){throw new FS.ErrnoError(errCode)}FS.doSetAttr(stream,node,{size:len,timestamp:Date.now()})},truncate(path,len){if(len<0){throw new FS.ErrnoError(28)}var node;if(typeof path=="string"){var lookup=FS.lookupPath(path,{follow:true});node=lookup.node}else{node=path}FS.doTruncate(null,node,len)},ftruncate(fd,len){var stream=FS.getStreamChecked(fd);if(len<0||(stream.flags&2097155)===0){throw new FS.ErrnoError(28)}FS.doTruncate(stream,stream.node,len)},utime(path,atime,mtime){var lookup=FS.lookupPath(path,{follow:true});var node=lookup.node;var setattr=FS.checkOpExists(node.node_ops.setattr,63);setattr(node,{atime,mtime})},open(path,flags,mode=438){if(path===""){throw new FS.ErrnoError(44)}flags=typeof flags=="string"?FS_modeStringToFlags(flags):flags;if(flags&64){mode=mode&4095|32768}else{mode=0}var node;var isDirPath;if(typeof path=="object"){node=path}else{isDirPath=path.endsWith("/");var lookup=FS.lookupPath(path,{follow:!(flags&131072),noent_okay:true});node=lookup.node;path=lookup.path}var created=false;if(flags&64){if(node){if(flags&128){throw new FS.ErrnoError(20)}}else if(isDirPath){throw new FS.ErrnoError(31)}else{node=FS.mknod(path,mode|511,0);created=true}}if(!node){throw new FS.ErrnoError(44)}if(FS.isChrdev(node.mode)){flags&=~512}if(flags&65536&&!FS.isDir(node.mode)){throw new FS.ErrnoError(54)}if(!created){var errCode=FS.mayOpen(node,flags);if(errCode){throw new FS.ErrnoError(errCode)}}if(flags&512&&!created){FS.truncate(node,0)}flags&=~(128|512|131072);var stream=FS.createStream({node,path:FS.getPath(node),flags,seekable:true,position:0,stream_ops:node.stream_ops,ungotten:[],error:false});if(stream.stream_ops.open){stream.stream_ops.open(stream)}if(created){FS.chmod(node,mode&511)}if(Module["logReadFiles"]&&!(flags&1)){if(!(path in FS.readFiles)){FS.readFiles[path]=1}}return stream},close(stream){if(FS.isClosed(stream)){throw new FS.ErrnoError(8)}if(stream.getdents)stream.getdents=null;try{if(stream.stream_ops.close){stream.stream_ops.close(stream)}}catch(e){throw e}finally{FS.closeStream(stream.fd)}stream.fd=null},isClosed(stream){return stream.fd===null},llseek(stream,offset,whence){if(FS.isClosed(stream)){throw new FS.ErrnoError(8)}if(!stream.seekable||!stream.stream_ops.llseek){throw new FS.ErrnoError(70)}if(whence!=0&&whence!=1&&whence!=2){throw new FS.ErrnoError(28)}stream.position=stream.stream_ops.llseek(stream,offset,whence);stream.ungotten=[];return stream.position},read(stream,buffer,offset,length,position){if(length<0||position<0){throw new FS.ErrnoError(28)}if(FS.isClosed(stream)){throw new FS.ErrnoError(8)}if((stream.flags&2097155)===1){throw new FS.ErrnoError(8)}if(FS.isDir(stream.node.mode)){throw new FS.ErrnoError(31)}if(!stream.stream_ops.read){throw new FS.ErrnoError(28)}var seeking=typeof position!="undefined";if(!seeking){position=stream.position}else if(!stream.seekable){throw new FS.ErrnoError(70)}var bytesRead=stream.stream_ops.read(stream,buffer,offset,length,position);if(!seeking)stream.position+=bytesRead;return bytesRead},write(stream,buffer,offset,length,position,canOwn){if(length<0||position<0){throw new FS.ErrnoError(28)}if(FS.isClosed(stream)){throw new FS.ErrnoError(8)}if((stream.flags&2097155)===0){throw new FS.ErrnoError(8)}if(FS.isDir(stream.node.mode)){throw new FS.ErrnoError(31)}if(!stream.stream_ops.write){throw new FS.ErrnoError(28)}if(stream.seekable&&stream.flags&1024){FS.llseek(stream,0,2)}var seeking=typeof position!="undefined";if(!seeking){position=stream.position}else if(!stream.seekable){throw new FS.ErrnoError(70)}var bytesWritten=stream.stream_ops.write(stream,buffer,offset,length,position,canOwn);if(!seeking)stream.position+=bytesWritten;return bytesWritten},mmap(stream,length,position,prot,flags){if((prot&2)!==0&&(flags&2)===0&&(stream.flags&2097155)!==2){throw new FS.ErrnoError(2)}if((stream.flags&2097155)===1){throw new FS.ErrnoError(2)}if(!stream.stream_ops.mmap){throw new FS.ErrnoError(43)}if(!length){throw new FS.ErrnoError(28)}return stream.stream_ops.mmap(stream,length,position,prot,flags)},msync(stream,buffer,offset,length,mmapFlags){if(!stream.stream_ops.msync){return 0}return stream.stream_ops.msync(stream,buffer,offset,length,mmapFlags)},ioctl(stream,cmd,arg){if(!stream.stream_ops.ioctl){throw new FS.ErrnoError(59)}return stream.stream_ops.ioctl(stream,cmd,arg)},readFile(path,opts={}){opts.flags=opts.flags||0;opts.encoding=opts.encoding||"binary";if(opts.encoding!=="utf8"&&opts.encoding!=="binary"){abort(`Invalid encoding type "${opts.encoding}"`)}var stream=FS.open(path,opts.flags);var stat=FS.stat(path);var length=stat.size;var buf=new Uint8Array(length);FS.read(stream,buf,0,length,0);if(opts.encoding==="utf8"){buf=UTF8ArrayToString(buf)}FS.close(stream);return buf},writeFile(path,data,opts={}){opts.flags=opts.flags||577;var stream=FS.open(path,opts.flags,opts.mode);if(typeof data=="string"){data=new Uint8Array(intArrayFromString(data,true))}if(ArrayBuffer.isView(data)){FS.write(stream,data,0,data.byteLength,undefined,opts.canOwn)}else{abort("Unsupported data type")}FS.close(stream)},cwd:()=>FS.currentPath,chdir(path){var lookup=FS.lookupPath(path,{follow:true});if(lookup.node===null){throw new FS.ErrnoError(44)}if(!FS.isDir(lookup.node.mode)){throw new FS.ErrnoError(54)}var errCode=FS.nodePermissions(lookup.node,"x");if(errCode){throw new FS.ErrnoError(errCode)}FS.currentPath=lookup.path},createDefaultDirectories(){FS.mkdir("/tmp");FS.mkdir("/home");FS.mkdir("/home/web_user")},createDefaultDevices(){FS.mkdir("/dev");FS.registerDevice(FS.makedev(1,3),{read:()=>0,write:(stream,buffer,offset,length,pos)=>length,llseek:()=>0});FS.mkdev("/dev/null",FS.makedev(1,3));TTY.register(FS.makedev(5,0),TTY.default_tty_ops);TTY.register(FS.makedev(6,0),TTY.default_tty1_ops);FS.mkdev("/dev/tty",FS.makedev(5,0));FS.mkdev("/dev/tty1",FS.makedev(6,0));var randomBuffer=new Uint8Array(1024),randomLeft=0;var randomByte=()=>{if(randomLeft===0){randomFill(randomBuffer);randomLeft=randomBuffer.byteLength}return randomBuffer[--randomLeft]};FS.createDevice("/dev","random",randomByte);FS.createDevice("/dev","urandom",randomByte);FS.mkdir("/dev/shm");FS.mkdir("/dev/shm/tmp")},createSpecialDirectories(){FS.mkdir("/proc");var proc_self=FS.mkdir("/proc/self");FS.mkdir("/proc/self/fd");FS.mount({mount(){var node=FS.createNode(proc_self,"fd",16895,73);node.stream_ops={llseek:MEMFS.stream_ops.llseek};node.node_ops={lookup(parent,name){var fd=+name;var stream=FS.getStreamChecked(fd);var ret={parent:null,mount:{mountpoint:"fake"},node_ops:{readlink:()=>stream.path},id:fd+1};ret.parent=ret;return ret},readdir(){return Array.from(FS.streams.entries()).filter(([k,v])=>v).map(([k,v])=>k.toString())}};return node}},{},"/proc/self/fd")},createStandardStreams(input,output,error){if(input){FS.createDevice("/dev","stdin",input)}else{FS.symlink("/dev/tty","/dev/stdin")}if(output){FS.createDevice("/dev","stdout",null,output)}else{FS.symlink("/dev/tty","/dev/stdout")}if(error){FS.createDevice("/dev","stderr",null,error)}else{FS.symlink("/dev/tty1","/dev/stderr")}var stdin=FS.open("/dev/stdin",0);var stdout=FS.open("/dev/stdout",1);var stderr=FS.open("/dev/stderr",1)},staticInit(){FS.nameTable=new Array(4096);FS.mount(MEMFS,{},"/");FS.createDefaultDirectories();FS.createDefaultDevices();FS.createSpecialDirectories();FS.filesystems={MEMFS}},init(input,output,error){FS.initialized=true;input??=Module["stdin"];output??=Module["stdout"];error??=Module["stderr"];FS.createStandardStreams(input,output,error)},quit(){FS.initialized=false;for(var stream of FS.streams){if(stream){FS.close(stream)}}},findObject(path,dontResolveLastLink){var ret=FS.analyzePath(path,dontResolveLastLink);if(!ret.exists){return null}return ret.object},analyzePath(path,dontResolveLastLink){try{var lookup=FS.lookupPath(path,{follow:!dontResolveLastLink});path=lookup.path}catch(e){}var ret={isRoot:false,exists:false,error:0,name:null,path:null,object:null,parentExists:false,parentPath:null,parentObject:null};try{var lookup=FS.lookupPath(path,{parent:true});ret.parentExists=true;ret.parentPath=lookup.path;ret.parentObject=lookup.node;ret.name=PATH.basename(path);lookup=FS.lookupPath(path,{follow:!dontResolveLastLink});ret.exists=true;ret.path=lookup.path;ret.object=lookup.node;ret.name=lookup.node.name;ret.isRoot=lookup.path==="/"}catch(e){ret.error=e.errno}return ret},createPath(parent,path,canRead,canWrite){parent=typeof parent=="string"?parent:FS.getPath(parent);var parts=path.split("/").reverse();while(parts.length){var part=parts.pop();if(!part)continue;var current=PATH.join2(parent,part);try{FS.mkdir(current)}catch(e){if(e.errno!=20)throw e}parent=current}return current},createFile(parent,name,properties,canRead,canWrite){var path=PATH.join2(typeof parent=="string"?parent:FS.getPath(parent),name);var mode=FS_getMode(canRead,canWrite);return FS.create(path,mode)},createDataFile(parent,name,data,canRead,canWrite,canOwn){var path=name;if(parent){parent=typeof parent=="string"?parent:FS.getPath(parent);path=name?PATH.join2(parent,name):parent}var mode=FS_getMode(canRead,canWrite);var node=FS.create(path,mode);if(data){if(typeof data=="string"){var arr=new Array(data.length);for(var i=0,len=data.length;i<len;++i)arr[i]=data.charCodeAt(i);data=arr}FS.chmod(node,mode|146);var stream=FS.open(node,577);FS.write(stream,data,0,data.length,0,canOwn);FS.close(stream);FS.chmod(node,mode)}},createDevice(parent,name,input,output){var path=PATH.join2(typeof parent=="string"?parent:FS.getPath(parent),name);var mode=FS_getMode(!!input,!!output);FS.createDevice.major??=64;var dev=FS.makedev(FS.createDevice.major++,0);FS.registerDevice(dev,{open(stream){stream.seekable=false},close(stream){if(output?.buffer?.length){output(10)}},read(stream,buffer,offset,length,pos){var bytesRead=0;for(var i=0;i<length;i++){var result;try{result=input()}catch(e){throw new FS.ErrnoError(29)}if(result===undefined&&bytesRead===0){throw new FS.ErrnoError(6)}if(result===null||result===undefined)break;bytesRead++;buffer[offset+i]=result}if(bytesRead){stream.node.atime=Date.now()}return bytesRead},write(stream,buffer,offset,length,pos){for(var i=0;i<length;i++){try{output(buffer[offset+i])}catch(e){throw new FS.ErrnoError(29)}}if(length){stream.node.mtime=stream.node.ctime=Date.now()}return i}});return FS.mkdev(path,mode,dev)},forceLoadFile(obj){if(obj.isDevice||obj.isFolder||obj.link||obj.contents)return true;if(globalThis.XMLHttpRequest){abort("Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.")}else{try{obj.contents=readBinary(obj.url)}catch(e){throw new FS.ErrnoError(29)}}},createLazyFile(parent,name,url,canRead,canWrite){class LazyUint8Array{lengthKnown=false;chunks=[];get(idx){if(idx>this.length-1||idx<0){return undefined}var chunkOffset=idx%this.chunkSize;var chunkNum=idx/this.chunkSize|0;return this.getter(chunkNum)[chunkOffset]}setDataGetter(getter){this.getter=getter}cacheLength(){var xhr=new XMLHttpRequest;xhr.open("HEAD",url,false);xhr.send(null);if(!(xhr.status>=200&&xhr.status<300||xhr.status===304))abort("Couldn't load "+url+". Status: "+xhr.status);var datalength=Number(xhr.getResponseHeader("Content-length"));var header;var hasByteServing=(header=xhr.getResponseHeader("Accept-Ranges"))&&header==="bytes";var usesGzip=(header=xhr.getResponseHeader("Content-Encoding"))&&header==="gzip";var chunkSize=1024*1024;if(!hasByteServing)chunkSize=datalength;var doXHR=(from,to)=>{if(from>to)abort("invalid range ("+from+", "+to+") or no bytes requested!");if(to>datalength-1)abort("only "+datalength+" bytes available! programmer error!");var xhr=new XMLHttpRequest;xhr.open("GET",url,false);if(datalength!==chunkSize)xhr.setRequestHeader("Range","bytes="+from+"-"+to);xhr.responseType="arraybuffer";if(xhr.overrideMimeType){xhr.overrideMimeType("text/plain; charset=x-user-defined")}xhr.send(null);if(!(xhr.status>=200&&xhr.status<300||xhr.status===304))abort("Couldn't load "+url+". Status: "+xhr.status);if(xhr.response!==undefined){return new Uint8Array(xhr.response||[])}return intArrayFromString(xhr.responseText||"",true)};var lazyArray=this;lazyArray.setDataGetter(chunkNum=>{var start=chunkNum*chunkSize;var end=(chunkNum+1)*chunkSize-1;end=Math.min(end,datalength-1);if(typeof lazyArray.chunks[chunkNum]=="undefined"){lazyArray.chunks[chunkNum]=doXHR(start,end)}if(typeof lazyArray.chunks[chunkNum]=="undefined")abort("doXHR failed!");return lazyArray.chunks[chunkNum]});if(usesGzip||!datalength){chunkSize=datalength=1;datalength=this.getter(0).length;chunkSize=datalength;out("LazyFiles on gzip forces download of the whole file when length is accessed")}this._length=datalength;this._chunkSize=chunkSize;this.lengthKnown=true}get length(){if(!this.lengthKnown){this.cacheLength()}return this._length}get chunkSize(){if(!this.lengthKnown){this.cacheLength()}return this._chunkSize}}if(globalThis.XMLHttpRequest){if(!ENVIRONMENT_IS_WORKER)abort("Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc");var lazyArray=new LazyUint8Array;var properties={isDevice:false,contents:lazyArray}}else{var properties={isDevice:false,url}}var node=FS.createFile(parent,name,properties,canRead,canWrite);if(properties.contents){node.contents=properties.contents}else if(properties.url){node.contents=null;node.url=properties.url}Object.defineProperties(node,{usedBytes:{get:function(){return this.contents.length}}});var stream_ops={};for(const[key,fn]of Object.entries(node.stream_ops)){stream_ops[key]=(...args)=>{FS.forceLoadFile(node);return fn(...args)}}function writeChunks(stream,buffer,offset,length,position){var contents=stream.node.contents;if(position>=contents.length)return 0;var size=Math.min(contents.length-position,length);if(contents.slice){for(var i=0;i<size;i++){buffer[offset+i]=contents[position+i]}}else{for(var i=0;i<size;i++){buffer[offset+i]=contents.get(position+i)}}return size}stream_ops.read=(stream,buffer,offset,length,position)=>{FS.forceLoadFile(node);return writeChunks(stream,buffer,offset,length,position)};stream_ops.mmap=(stream,length,position,prot,flags)=>{FS.forceLoadFile(node);var ptr=mmapAlloc(length);if(!ptr){throw new FS.ErrnoError(48)}writeChunks(stream,HEAP8,ptr,length,position);return{ptr,allocated:true}};node.stream_ops=stream_ops;return node}};var UTF8ToString=(ptr,maxBytesToRead,ignoreNul)=>ptr?UTF8ArrayToString(HEAPU8,ptr,maxBytesToRead,ignoreNul):"";var SYSCALLS={calculateAt(dirfd,path,allowEmpty){if(PATH.isAbs(path)){return path}var dir;if(dirfd===-100){dir=FS.cwd()}else{var dirstream=SYSCALLS.getStreamFromFD(dirfd);dir=dirstream.path}if(path.length==0){if(!allowEmpty){throw new FS.ErrnoError(44)}return dir}return dir+"/"+path},writeStat(buf,stat){HEAPU32[buf>>2]=stat.dev;HEAPU32[buf+4>>2]=stat.mode;HEAPU32[buf+8>>2]=stat.nlink;HEAPU32[buf+12>>2]=stat.uid;HEAPU32[buf+16>>2]=stat.gid;HEAPU32[buf+20>>2]=stat.rdev;HEAP64[buf+24>>3]=BigInt(stat.size);HEAP32[buf+32>>2]=4096;HEAP32[buf+36>>2]=stat.blocks;var atime=stat.atime.getTime();var mtime=stat.mtime.getTime();var ctime=stat.ctime.getTime();HEAP64[buf+40>>3]=BigInt(Math.floor(atime/1e3));HEAPU32[buf+48>>2]=atime%1e3*1e3*1e3;HEAP64[buf+56>>3]=BigInt(Math.floor(mtime/1e3));HEAPU32[buf+64>>2]=mtime%1e3*1e3*1e3;HEAP64[buf+72>>3]=BigInt(Math.floor(ctime/1e3));HEAPU32[buf+80>>2]=ctime%1e3*1e3*1e3;HEAP64[buf+88>>3]=BigInt(stat.ino);return 0},writeStatFs(buf,stats){HEAPU32[buf+4>>2]=stats.bsize;HEAPU32[buf+60>>2]=stats.bsize;HEAP64[buf+8>>3]=BigInt(stats.blocks);HEAP64[buf+16>>3]=BigInt(stats.bfree);HEAP64[buf+24>>3]=BigInt(stats.bavail);HEAP64[buf+32>>3]=BigInt(stats.files);HEAP64[buf+40>>3]=BigInt(stats.ffree);HEAPU32[buf+48>>2]=stats.fsid;HEAPU32[buf+64>>2]=stats.flags;HEAPU32[buf+56>>2]=stats.namelen},doMsync(addr,stream,len,flags,offset){if(!FS.isFile(stream.node.mode)){throw new FS.ErrnoError(43)}if(flags&2){return 0}var buffer=HEAPU8.slice(addr,addr+len);FS.msync(stream,buffer,offset,len,flags)},getStreamFromFD(fd){var stream=FS.getStreamChecked(fd);return stream},varargs:undefined,getStr(ptr){var ret=UTF8ToString(ptr);return ret}};function ___syscall_fcntl64(fd,cmd,varargs){SYSCALLS.varargs=varargs;try{var stream=SYSCALLS.getStreamFromFD(fd);switch(cmd){case 0:{var arg=syscallGetVarargI();if(arg<0){return-28}while(FS.streams[arg]){arg++}var newStream;newStream=FS.dupStream(stream,arg);return newStream.fd}case 1:case 2:return 0;case 3:return stream.flags;case 4:{var arg=syscallGetVarargI();stream.flags|=arg;return 0}case 12:{var arg=syscallGetVarargP();var offset=0;HEAP16[arg+offset>>1]=2;return 0}case 13:case 14:return 0}return-28}catch(e){if(typeof FS=="undefined"||!(e.name==="ErrnoError"))throw e;return-e.errno}}function ___syscall_fstat64(fd,buf){try{return SYSCALLS.writeStat(buf,FS.fstat(fd))}catch(e){if(typeof FS=="undefined"||!(e.name==="ErrnoError"))throw e;return-e.errno}}var stringToUTF8=(str,outPtr,maxBytesToWrite)=>stringToUTF8Array(str,HEAPU8,outPtr,maxBytesToWrite);function ___syscall_getcwd(buf,size){try{if(size===0)return-28;var cwd=FS.cwd();var cwdLengthInBytes=lengthBytesUTF8(cwd)+1;if(size<cwdLengthInBytes)return-68;stringToUTF8(cwd,buf,size);return cwdLengthInBytes}catch(e){if(typeof FS=="undefined"||!(e.name==="ErrnoError"))throw e;return-e.errno}}function ___syscall_getdents64(fd,dirp,count){try{var stream=SYSCALLS.getStreamFromFD(fd);stream.getdents||=FS.readdir(stream.path);var struct_size=280;var pos=0;var off=FS.llseek(stream,0,1);var startIdx=Math.floor(off/struct_size);var endIdx=Math.min(stream.getdents.length,startIdx+Math.floor(count/struct_size));for(var idx=startIdx;idx<endIdx;idx++){var id;var type;var name=stream.getdents[idx];if(name==="."){id=stream.node.id;type=4}else if(name===".."){var lookup=FS.lookupPath(stream.path,{parent:true});id=lookup.node.id;type=4}else{var child;try{child=FS.lookupNode(stream.node,name)}catch(e){if(e?.errno===28){continue}throw e}id=child.id;type=FS.isChrdev(child.mode)?2:FS.isDir(child.mode)?4:FS.isLink(child.mode)?10:8}HEAP64[dirp+pos>>3]=BigInt(id);HEAP64[dirp+pos+8>>3]=BigInt((idx+1)*struct_size);HEAP16[dirp+pos+16>>1]=280;HEAP8[dirp+pos+18]=type;stringToUTF8(name,dirp+pos+19,256);pos+=struct_size}FS.llseek(stream,idx*struct_size,0);return pos}catch(e){if(typeof FS=="undefined"||!(e.name==="ErrnoError"))throw e;return-e.errno}}function ___syscall_ioctl(fd,op,varargs){SYSCALLS.varargs=varargs;try{var stream=SYSCALLS.getStreamFromFD(fd);switch(op){case 21509:{if(!stream.tty)return-59;return 0}case 21505:{if(!stream.tty)return-59;if(stream.tty.ops.ioctl_tcgets){var termios=stream.tty.ops.ioctl_tcgets(stream);var argp=syscallGetVarargP();HEAP32[argp>>2]=termios.c_iflag||0;HEAP32[argp+4>>2]=termios.c_oflag||0;HEAP32[argp+8>>2]=termios.c_cflag||0;HEAP32[argp+12>>2]=termios.c_lflag||0;for(var i=0;i<32;i++){HEAP8[argp+i+17]=termios.c_cc[i]||0}return 0}return 0}case 21510:case 21511:case 21512:{if(!stream.tty)return-59;return 0}case 21506:case 21507:case 21508:{if(!stream.tty)return-59;if(stream.tty.ops.ioctl_tcsets){var argp=syscallGetVarargP();var c_iflag=HEAP32[argp>>2];var c_oflag=HEAP32[argp+4>>2];var c_cflag=HEAP32[argp+8>>2];var c_lflag=HEAP32[argp+12>>2];var c_cc=[];for(var i=0;i<32;i++){c_cc.push(HEAP8[argp+i+17])}return stream.tty.ops.ioctl_tcsets(stream.tty,op,{c_iflag,c_oflag,c_cflag,c_lflag,c_cc})}return 0}case 21519:{if(!stream.tty)return-59;var argp=syscallGetVarargP();HEAP32[argp>>2]=0;return 0}case 21520:{if(!stream.tty)return-59;return-28}case 21537:case 21531:{var argp=syscallGetVarargP();return FS.ioctl(stream,op,argp)}case 21523:{if(!stream.tty)return-59;if(stream.tty.ops.ioctl_tiocgwinsz){var winsize=stream.tty.ops.ioctl_tiocgwinsz(stream.tty);var argp=syscallGetVarargP();HEAP16[argp>>1]=winsize[0];HEAP16[argp+2>>1]=winsize[1]}return 0}case 21524:{if(!stream.tty)return-59;return 0}case 21515:{if(!stream.tty)return-59;return 0}default:return-28}}catch(e){if(typeof FS=="undefined"||!(e.name==="ErrnoError"))throw e;return-e.errno}}function ___syscall_lstat64(path,buf){try{path=SYSCALLS.getStr(path);return SYSCALLS.writeStat(buf,FS.lstat(path))}catch(e){if(typeof FS=="undefined"||!(e.name==="ErrnoError"))throw e;return-e.errno}}function ___syscall_mkdirat(dirfd,path,mode){try{path=SYSCALLS.getStr(path);path=SYSCALLS.calculateAt(dirfd,path);FS.mkdir(path,mode,0);return 0}catch(e){if(typeof FS=="undefined"||!(e.name==="ErrnoError"))throw e;return-e.errno}}function ___syscall_newfstatat(dirfd,path,buf,flags){try{path=SYSCALLS.getStr(path);var nofollow=flags&256;var allowEmpty=flags&4096;flags=flags&~6400;path=SYSCALLS.calculateAt(dirfd,path,allowEmpty);return SYSCALLS.writeStat(buf,nofollow?FS.lstat(path):FS.stat(path))}catch(e){if(typeof FS=="undefined"||!(e.name==="ErrnoError"))throw e;return-e.errno}}function ___syscall_openat(dirfd,path,flags,varargs){SYSCALLS.varargs=varargs;try{path=SYSCALLS.getStr(path);path=SYSCALLS.calculateAt(dirfd,path);var mode=varargs?syscallGetVarargI():0;return FS.open(path,flags,mode).fd}catch(e){if(typeof FS=="undefined"||!(e.name==="ErrnoError"))throw e;return-e.errno}}function ___syscall_readlinkat(dirfd,path,buf,bufsize){try{path=SYSCALLS.getStr(path);path=SYSCALLS.calculateAt(dirfd,path);if(bufsize<=0)return-28;var ret=FS.readlink(path);var len=Math.min(bufsize,lengthBytesUTF8(ret));var endChar=HEAP8[buf+len];stringToUTF8(ret,buf,bufsize+1);HEAP8[buf+len]=endChar;return len}catch(e){if(typeof FS=="undefined"||!(e.name==="ErrnoError"))throw e;return-e.errno}}function ___syscall_rmdir(path){try{path=SYSCALLS.getStr(path);FS.rmdir(path);return 0}catch(e){if(typeof FS=="undefined"||!(e.name==="ErrnoError"))throw e;return-e.errno}}function ___syscall_stat64(path,buf){try{path=SYSCALLS.getStr(path);return SYSCALLS.writeStat(buf,FS.stat(path))}catch(e){if(typeof FS=="undefined"||!(e.name==="ErrnoError"))throw e;return-e.errno}}function ___syscall_unlinkat(dirfd,path,flags){try{path=SYSCALLS.getStr(path);path=SYSCALLS.calculateAt(dirfd,path);if(!flags){FS.unlink(path)}else if(flags===512){FS.rmdir(path)}else{return-28}return 0}catch(e){if(typeof FS=="undefined"||!(e.name==="ErrnoError"))throw e;return-e.errno}}var __abort_js=()=>abort("");var INT53_MAX=9007199254740992;var INT53_MIN=-9007199254740992;var bigintToI53Checked=num=>num<INT53_MIN||num>INT53_MAX?NaN:Number(num);function __gmtime_js(time,tmPtr){time=bigintToI53Checked(time);var date=new Date(time*1e3);HEAP32[tmPtr>>2]=date.getUTCSeconds();HEAP32[tmPtr+4>>2]=date.getUTCMinutes();HEAP32[tmPtr+8>>2]=date.getUTCHours();HEAP32[tmPtr+12>>2]=date.getUTCDate();HEAP32[tmPtr+16>>2]=date.getUTCMonth();HEAP32[tmPtr+20>>2]=date.getUTCFullYear()-1900;HEAP32[tmPtr+24>>2]=date.getUTCDay();var start=Date.UTC(date.getUTCFullYear(),0,1,0,0,0,0);var yday=(date.getTime()-start)/(1e3*60*60*24)|0;HEAP32[tmPtr+28>>2]=yday}var isLeapYear=year=>year%4===0&&(year%100!==0||year%400===0);var MONTH_DAYS_LEAP_CUMULATIVE=[0,31,60,91,121,152,182,213,244,274,305,335];var MONTH_DAYS_REGULAR_CUMULATIVE=[0,31,59,90,120,151,181,212,243,273,304,334];var ydayFromDate=date=>{var leap=isLeapYear(date.getFullYear());var monthDaysCumulative=leap?MONTH_DAYS_LEAP_CUMULATIVE:MONTH_DAYS_REGULAR_CUMULATIVE;var yday=monthDaysCumulative[date.getMonth()]+date.getDate()-1;return yday};function __localtime_js(time,tmPtr){time=bigintToI53Checked(time);var date=new Date(time*1e3);HEAP32[tmPtr>>2]=date.getSeconds();HEAP32[tmPtr+4>>2]=date.getMinutes();HEAP32[tmPtr+8>>2]=date.getHours();HEAP32[tmPtr+12>>2]=date.getDate();HEAP32[tmPtr+16>>2]=date.getMonth();HEAP32[tmPtr+20>>2]=date.getFullYear()-1900;HEAP32[tmPtr+24>>2]=date.getDay();var yday=ydayFromDate(date)|0;HEAP32[tmPtr+28>>2]=yday;HEAP32[tmPtr+36>>2]=-(date.getTimezoneOffset()*60);var start=new Date(date.getFullYear(),0,1);var summerOffset=new Date(date.getFullYear(),6,1).getTimezoneOffset();var winterOffset=start.getTimezoneOffset();var dst=(summerOffset!=winterOffset&&date.getTimezoneOffset()==Math.min(winterOffset,summerOffset))|0;HEAP32[tmPtr+32>>2]=dst}var __mktime_js=function(tmPtr){var ret=(()=>{var date=new Date(HEAP32[tmPtr+20>>2]+1900,HEAP32[tmPtr+16>>2],HEAP32[tmPtr+12>>2],HEAP32[tmPtr+8>>2],HEAP32[tmPtr+4>>2],HEAP32[tmPtr>>2],0);var dst=HEAP32[tmPtr+32>>2];var guessedOffset=date.getTimezoneOffset();var start=new Date(date.getFullYear(),0,1);var summerOffset=new Date(date.getFullYear(),6,1).getTimezoneOffset();var winterOffset=start.getTimezoneOffset();var dstOffset=Math.min(winterOffset,summerOffset);if(dst<0){HEAP32[tmPtr+32>>2]=Number(summerOffset!=winterOffset&&dstOffset==guessedOffset)}else if(dst>0!=(dstOffset==guessedOffset)){var nonDstOffset=Math.max(winterOffset,summerOffset);var trueOffset=dst>0?dstOffset:nonDstOffset;date.setTime(date.getTime()+(trueOffset-guessedOffset)*6e4)}HEAP32[tmPtr+24>>2]=date.getDay();var yday=ydayFromDate(date)|0;HEAP32[tmPtr+28>>2]=yday;HEAP32[tmPtr>>2]=date.getSeconds();HEAP32[tmPtr+4>>2]=date.getMinutes();HEAP32[tmPtr+8>>2]=date.getHours();HEAP32[tmPtr+12>>2]=date.getDate();HEAP32[tmPtr+16>>2]=date.getMonth();HEAP32[tmPtr+20>>2]=date.getYear();var timeMs=date.getTime();if(isNaN(timeMs)){return-1}return timeMs/1e3})();return BigInt(ret)};function __mmap_js(len,prot,flags,fd,offset,allocated,addr){offset=bigintToI53Checked(offset);try{var stream=SYSCALLS.getStreamFromFD(fd);var res=FS.mmap(stream,len,offset,prot,flags);var ptr=res.ptr;HEAP32[allocated>>2]=res.allocated;HEAPU32[addr>>2]=ptr;return 0}catch(e){if(typeof FS=="undefined"||!(e.name==="ErrnoError"))throw e;return-e.errno}}function __munmap_js(addr,len,prot,flags,fd,offset){offset=bigintToI53Checked(offset);try{var stream=SYSCALLS.getStreamFromFD(fd);if(prot&2){SYSCALLS.doMsync(addr,stream,len,flags,offset)}}catch(e){if(typeof FS=="undefined"||!(e.name==="ErrnoError"))throw e;return-e.errno}}var __tzset_js=(timezone,daylight,std_name,dst_name)=>{var currentYear=(new Date).getFullYear();var winter=new Date(currentYear,0,1);var summer=new Date(currentYear,6,1);var winterOffset=winter.getTimezoneOffset();var summerOffset=summer.getTimezoneOffset();var stdTimezoneOffset=Math.max(winterOffset,summerOffset);HEAPU32[timezone>>2]=stdTimezoneOffset*60;HEAP32[daylight>>2]=Number(winterOffset!=summerOffset);var extractZone=timezoneOffset=>{var sign=timezoneOffset>=0?"-":"+";var absOffset=Math.abs(timezoneOffset);var hours=String(Math.floor(absOffset/60)).padStart(2,"0");var minutes=String(absOffset%60).padStart(2,"0");return`UTC${sign}${hours}${minutes}`};var winterName=extractZone(winterOffset);var summerName=extractZone(summerOffset);if(summerOffset<winterOffset){stringToUTF8(winterName,std_name,17);stringToUTF8(summerName,dst_name,17)}else{stringToUTF8(winterName,dst_name,17);stringToUTF8(summerName,std_name,17)}};var _emscripten_get_now=()=>performance.now();var _emscripten_date_now=()=>Date.now();var nowIsMonotonic=1;var checkWasiClock=clock_id=>clock_id>=0&&clock_id<=3;function _clock_time_get(clk_id,ignored_precision,ptime){ignored_precision=bigintToI53Checked(ignored_precision);if(!checkWasiClock(clk_id)){return 28}var now;if(clk_id===0){now=_emscripten_date_now()}else if(nowIsMonotonic){now=_emscripten_get_now()}else{return 52}var nsec=Math.round(now*1e3*1e3);HEAP64[ptime>>3]=BigInt(nsec);return 0}var readEmAsmArgsArray=[];var readEmAsmArgs=(sigPtr,buf)=>{readEmAsmArgsArray.length=0;var ch;while(ch=HEAPU8[sigPtr++]){var wide=ch!=105;wide&=ch!=112;buf+=wide&&buf%8?4:0;readEmAsmArgsArray.push(ch==112?HEAPU32[buf>>2]:ch==106?HEAP64[buf>>3]:ch==105?HEAP32[buf>>2]:HEAPF64[buf>>3]);buf+=wide?8:4}return readEmAsmArgsArray};var runEmAsmFunction=(code,sigPtr,argbuf)=>{var args=readEmAsmArgs(sigPtr,argbuf);return ASM_CONSTS[code](...args)};var _emscripten_asm_const_int=(code,sigPtr,argbuf)=>runEmAsmFunction(code,sigPtr,argbuf);var _emscripten_errn=(str,len)=>err(UTF8ToString(str,len));var getHeapMax=()=>2147483648;var _emscripten_get_heap_max=()=>getHeapMax();var UNWIND_CACHE={};var stringToNewUTF8=str=>{var size=lengthBytesUTF8(str)+1;var ret=_malloc(size);if(ret)stringToUTF8(str,ret,size);return ret};var convertFrameToPC=frame=>{var match;if(match=/\bwasm-function\[\d+\]:(0x[0-9a-f]+)/.exec(frame)){return+match[1]}else if(match=/:(\d+):\d+(?:\)|$)/.exec(frame)){return 2147483648|+match[1]}return 0};var saveInUnwindCache=callstack=>{for(var line of callstack){var pc=convertFrameToPC(line);if(pc){UNWIND_CACHE[pc]=line}}};var jsStackTrace=()=>(new Error).stack.toString();var _emscripten_stack_snapshot=()=>{var callstack=jsStackTrace().split("\n");if(callstack[0]=="Error"){callstack.shift()}saveInUnwindCache(callstack);UNWIND_CACHE.last_addr=convertFrameToPC(callstack[3]);UNWIND_CACHE.last_stack=callstack;return UNWIND_CACHE.last_addr};var _emscripten_pc_get_function=pc=>{var frame=UNWIND_CACHE[pc];if(!frame)return 0;var name;var match;if(match=/^\s+at .*\.wasm\.(.*) \(.*\)$/.exec(frame)){name=match[1]}else if(match=/^\s+at (.*) \(.*\)$/.exec(frame)){name=match[1]}else if(match=/^(.+?)@/.exec(frame)){name=match[1]}else{return 0}_free(_emscripten_pc_get_function.ret??0);_emscripten_pc_get_function.ret=stringToNewUTF8(name);return _emscripten_pc_get_function.ret};var growMemory=size=>{var oldHeapSize=wasmMemory.buffer.byteLength;var pages=(size-oldHeapSize+65535)/65536|0;try{wasmMemory.grow(pages);updateMemoryViews();return 1}catch(e){}};var _emscripten_resize_heap=requestedSize=>{var oldSize=HEAPU8.length;requestedSize>>>=0;var maxHeapSize=getHeapMax();if(requestedSize>maxHeapSize){return false}for(var cutDown=1;cutDown<=4;cutDown*=2){var overGrownHeapSize=oldSize*(1+.2/cutDown);overGrownHeapSize=Math.min(overGrownHeapSize,requestedSize+100663296);var newSize=Math.min(maxHeapSize,alignMemory(Math.max(requestedSize,overGrownHeapSize),65536));var replacement=growMemory(newSize);if(replacement){return true}}return false};var _emscripten_stack_unwind_buffer=(addr,buffer,count)=>{var stack;if(UNWIND_CACHE.last_addr==addr){stack=UNWIND_CACHE.last_stack}else{stack=jsStackTrace().split("\n");if(stack[0]=="Error"){stack.shift()}saveInUnwindCache(stack)}var offset=3;while(stack[offset]&&convertFrameToPC(stack[offset])!=addr){++offset}for(var i=0;i<count&&stack[i+offset];++i){HEAP32[buffer+i*4>>2]=convertFrameToPC(stack[i+offset])}return i};var ENV={};var getExecutableName=()=>thisProgram||"./this.program";var getEnvStrings=()=>{if(!getEnvStrings.strings){var lang=(globalThis.navigator?.language??"C").replace("-","_")+".UTF-8";var env={USER:"web_user",LOGNAME:"web_user",PATH:"/",PWD:"/",HOME:"/home/web_user",LANG:lang,_:getExecutableName()};for(var x in ENV){if(ENV[x]===undefined)delete env[x];else env[x]=ENV[x]}var strings=[];for(var x in env){strings.push(`${x}=${env[x]}`)}getEnvStrings.strings=strings}return getEnvStrings.strings};var _environ_get=(__environ,environ_buf)=>{var bufSize=0;var envp=0;for(var string of getEnvStrings()){var ptr=environ_buf+bufSize;HEAPU32[__environ+envp>>2]=ptr;bufSize+=stringToUTF8(string,ptr,Infinity)+1;envp+=4}return 0};var _environ_sizes_get=(penviron_count,penviron_buf_size)=>{var strings=getEnvStrings();HEAPU32[penviron_count>>2]=strings.length;var bufSize=0;for(var string of strings){bufSize+=lengthBytesUTF8(string)+1}HEAPU32[penviron_buf_size>>2]=bufSize;return 0};var runtimeKeepaliveCounter=0;var keepRuntimeAlive=()=>noExitRuntime||runtimeKeepaliveCounter>0;var _proc_exit=code=>{EXITSTATUS=code;if(!keepRuntimeAlive()){Module["onExit"]?.(code);ABORT=true}quit_(code,new ExitStatus(code))};var exitJS=(status,implicit)=>{EXITSTATUS=status;_proc_exit(status)};var _exit=exitJS;function _fd_close(fd){try{var stream=SYSCALLS.getStreamFromFD(fd);FS.close(stream);return 0}catch(e){if(typeof FS=="undefined"||!(e.name==="ErrnoError"))throw e;return e.errno}}var doReadv=(stream,iov,iovcnt,offset)=>{var ret=0;for(var i=0;i<iovcnt;i++){var ptr=HEAPU32[iov>>2];var len=HEAPU32[iov+4>>2];iov+=8;var curr=FS.read(stream,HEAP8,ptr,len,offset);if(curr<0)return-1;ret+=curr;if(curr<len)break;if(typeof offset!="undefined"){offset+=curr}}return ret};function _fd_read(fd,iov,iovcnt,pnum){try{var stream=SYSCALLS.getStreamFromFD(fd);var num=doReadv(stream,iov,iovcnt);HEAPU32[pnum>>2]=num;return 0}catch(e){if(typeof FS=="undefined"||!(e.name==="ErrnoError"))throw e;return e.errno}}function _fd_seek(fd,offset,whence,newOffset){offset=bigintToI53Checked(offset);try{if(isNaN(offset))return 61;var stream=SYSCALLS.getStreamFromFD(fd);FS.llseek(stream,offset,whence);HEAP64[newOffset>>3]=BigInt(stream.position);if(stream.getdents&&offset===0&&whence===0)stream.getdents=null;return 0}catch(e){if(typeof FS=="undefined"||!(e.name==="ErrnoError"))throw e;return e.errno}}var doWritev=(stream,iov,iovcnt,offset)=>{var ret=0;for(var i=0;i<iovcnt;i++){var ptr=HEAPU32[iov>>2];var len=HEAPU32[iov+4>>2];iov+=8;var curr=FS.write(stream,HEAP8,ptr,len,offset);if(curr<0)return-1;ret+=curr;if(curr<len){break}if(typeof offset!="undefined"){offset+=curr}}return ret};function _fd_write(fd,iov,iovcnt,pnum){try{var stream=SYSCALLS.getStreamFromFD(fd);var num=doWritev(stream,iov,iovcnt);HEAPU32[pnum>>2]=num;return 0}catch(e){if(typeof FS=="undefined"||!(e.name==="ErrnoError"))throw e;return e.errno}}var getCFunc=ident=>{var func=Module["_"+ident];return func};var writeArrayToMemory=(array,buffer)=>{HEAP8.set(array,buffer)};var stackAlloc=sz=>__emscripten_stack_alloc(sz);var stringToUTF8OnStack=str=>{var size=lengthBytesUTF8(str)+1;var ret=stackAlloc(size);stringToUTF8(str,ret,size);return ret};var ccall=(ident,returnType,argTypes,args,opts)=>{var toC={string:str=>{var ret=0;if(str!==null&&str!==undefined&&str!==0){ret=stringToUTF8OnStack(str)}return ret},array:arr=>{var ret=stackAlloc(arr.length);writeArrayToMemory(arr,ret);return ret}};function convertReturnValue(ret){if(returnType==="string"){return UTF8ToString(ret)}if(returnType==="boolean")return Boolean(ret);return ret}var func=getCFunc(ident);var cArgs=[];var stack=0;if(args){for(var i=0;i<args.length;i++){var converter=toC[argTypes[i]];if(converter){if(stack===0)stack=stackSave();cArgs[i]=converter(args[i])}else{cArgs[i]=args[i]}}}var ret=func(...cArgs);function onDone(ret){if(stack!==0)stackRestore(stack);return convertReturnValue(ret)}ret=onDone(ret);return ret};var FS_createPath=(...args)=>FS.createPath(...args);var FS_unlink=(...args)=>FS.unlink(...args);var FS_createLazyFile=(...args)=>FS.createLazyFile(...args);var FS_createDevice=(...args)=>FS.createDevice(...args);FS.createPreloadedFile=FS_createPreloadedFile;FS.preloadFile=FS_preloadFile;FS.staticInit();{if(Module["noExitRuntime"])noExitRuntime=Module["noExitRuntime"];if(Module["preloadPlugins"])preloadPlugins=Module["preloadPlugins"];if(Module["print"])out=Module["print"];if(Module["printErr"])err=Module["printErr"];if(Module["wasmBinary"])wasmBinary=Module["wasmBinary"];if(Module["arguments"])arguments_=Module["arguments"];if(Module["thisProgram"])thisProgram=Module["thisProgram"];if(Module["preInit"]){if(typeof Module["preInit"]=="function")Module["preInit"]=[Module["preInit"]];while(Module["preInit"].length>0){Module["preInit"].shift()()}}}Module["addRunDependency"]=addRunDependency;Module["removeRunDependency"]=removeRunDependency;Module["ccall"]=ccall;Module["setValue"]=setValue;Module["getValue"]=getValue;Module["UTF8ToString"]=UTF8ToString;Module["stringToUTF8"]=stringToUTF8;Module["lengthBytesUTF8"]=lengthBytesUTF8;Module["FS_preloadFile"]=FS_preloadFile;Module["FS_unlink"]=FS_unlink;Module["FS_createPath"]=FS_createPath;Module["FS_createDevice"]=FS_createDevice;Module["FS_createDataFile"]=FS_createDataFile;Module["FS_createLazyFile"]=FS_createLazyFile;var ASM_CONSTS={1146e3:()=>typeof wasmOffsetConverter!=="undefined",1146057:($0,$1,$2,$3,$4)=>{if(typeof Module=="undefined"||!Module.MountedFiles){return 1}let fileName=UTF8ToString(Number($0>>>0));if(fileName.startsWith("./")){fileName=fileName.substring(2)}const fileData=Module.MountedFiles.get(fileName);if(!fileData){return 2}const offset=Number($1>>>0);const length=Number($2>>>0);const dataIdOrBuffer=Number($3>>>0);const loadType=$4;if(offset+length>fileData.byteLength){return 3}try{const data=fileData.subarray(offset,offset+length);switch(loadType){case 0:HEAPU8.set(data,dataIdOrBuffer);break;case 1:if(Module.webgpuUploadExternalBuffer){Module.webgpuUploadExternalBuffer(dataIdOrBuffer,data)}else{Module.jsepUploadExternalBuffer(dataIdOrBuffer,data)}break;default:return 4}return 0}catch{return 4}}};function HaveOffsetConverter(){return typeof wasmOffsetConverter!=="undefined"}var _MyPrint,_CopyHeap,_SherpaOnnxWriteWave,_SherpaOnnxReadWave,_SherpaOnnxReadWaveFromBinaryData,_SherpaOnnxFreeWave,_SherpaOnnxCreateOfflineSpeechDenoiser,_SherpaOnnxDestroyOfflineSpeechDenoiser,_SherpaOnnxOfflineSpeechDenoiserGetSampleRate,_SherpaOnnxOfflineSpeechDenoiserRun,_SherpaOnnxDestroyDenoisedAudio,_SherpaOnnxCreateOnlineSpeechDenoiser,_SherpaOnnxDestroyOnlineSpeechDenoiser,_SherpaOnnxOnlineSpeechDenoiserGetSampleRate,_SherpaOnnxOnlineSpeechDenoiserGetFrameShiftInSamples,_SherpaOnnxOnlineSpeechDenoiserRun,_SherpaOnnxOnlineSpeechDenoiserFlush,_SherpaOnnxOnlineSpeechDenoiserReset,_emscripten_builtin_memalign,_malloc,_free,__emscripten_stack_restore,__emscripten_stack_alloc,_emscripten_stack_get_current,memory,__indirect_function_table,wasmMemory;function assignWasmExports(wasmExports){_MyPrint=Module["_MyPrint"]=wasmExports["Q"];_CopyHeap=Module["_CopyHeap"]=wasmExports["R"];_SherpaOnnxWriteWave=Module["_SherpaOnnxWriteWave"]=wasmExports["S"];_SherpaOnnxReadWave=Module["_SherpaOnnxReadWave"]=wasmExports["T"];_SherpaOnnxReadWaveFromBinaryData=Module["_SherpaOnnxReadWaveFromBinaryData"]=wasmExports["U"];_SherpaOnnxFreeWave=Module["_SherpaOnnxFreeWave"]=wasmExports["V"];_SherpaOnnxCreateOfflineSpeechDenoiser=Module["_SherpaOnnxCreateOfflineSpeechDenoiser"]=wasmExports["W"];_SherpaOnnxDestroyOfflineSpeechDenoiser=Module["_SherpaOnnxDestroyOfflineSpeechDenoiser"]=wasmExports["X"];_SherpaOnnxOfflineSpeechDenoiserGetSampleRate=Module["_SherpaOnnxOfflineSpeechDenoiserGetSampleRate"]=wasmExports["Y"];_SherpaOnnxOfflineSpeechDenoiserRun=Module["_SherpaOnnxOfflineSpeechDenoiserRun"]=wasmExports["Z"];_SherpaOnnxDestroyDenoisedAudio=Module["_SherpaOnnxDestroyDenoisedAudio"]=wasmExports["_"];_SherpaOnnxCreateOnlineSpeechDenoiser=Module["_SherpaOnnxCreateOnlineSpeechDenoiser"]=wasmExports["$"];_SherpaOnnxDestroyOnlineSpeechDenoiser=Module["_SherpaOnnxDestroyOnlineSpeechDenoiser"]=wasmExports["aa"];_SherpaOnnxOnlineSpeechDenoiserGetSampleRate=Module["_SherpaOnnxOnlineSpeechDenoiserGetSampleRate"]=wasmExports["ba"];_SherpaOnnxOnlineSpeechDenoiserGetFrameShiftInSamples=Module["_SherpaOnnxOnlineSpeechDenoiserGetFrameShiftInSamples"]=wasmExports["ca"];_SherpaOnnxOnlineSpeechDenoiserRun=Module["_SherpaOnnxOnlineSpeechDenoiserRun"]=wasmExports["da"];_SherpaOnnxOnlineSpeechDenoiserFlush=Module["_SherpaOnnxOnlineSpeechDenoiserFlush"]=wasmExports["ea"];_SherpaOnnxOnlineSpeechDenoiserReset=Module["_SherpaOnnxOnlineSpeechDenoiserReset"]=wasmExports["fa"];_emscripten_builtin_memalign=wasmExports["ga"];_malloc=Module["_malloc"]=wasmExports["ha"];_free=Module["_free"]=wasmExports["ia"];__emscripten_stack_restore=wasmExports["ja"];__emscripten_stack_alloc=wasmExports["ka"];_emscripten_stack_get_current=wasmExports["la"];memory=wasmMemory=wasmExports["O"];__indirect_function_table=wasmExports["__indirect_function_table"]}var wasmImports={q:HaveOffsetConverter,a:___cxa_throw,b:___syscall_fcntl64,I:___syscall_fstat64,A:___syscall_getcwd,B:___syscall_getdents64,N:___syscall_ioctl,F:___syscall_lstat64,C:___syscall_mkdirat,G:___syscall_newfstatat,g:___syscall_openat,z:___syscall_readlinkat,x:___syscall_rmdir,H:___syscall_stat64,y:___syscall_unlinkat,n:__abort_js,t:__gmtime_js,u:__localtime_js,v:__mktime_js,D:__mmap_js,E:__munmap_js,k:__tzset_js,L:_clock_time_get,h:_emscripten_asm_const_int,K:_emscripten_date_now,i:_emscripten_errn,J:_emscripten_get_heap_max,c:_emscripten_get_now,p:_emscripten_pc_get_function,w:_emscripten_resize_heap,s:_emscripten_stack_snapshot,r:_emscripten_stack_unwind_buffer,l:_environ_get,m:_environ_sizes_get,f:_exit,d:_fd_close,j:_fd_read,M:_fd_seek,e:_fd_write,o:_proc_exit};function run(){if(runDependencies>0){dependenciesFulfilled=run;return}preRun();if(runDependencies>0){dependenciesFulfilled=run;return}function doRun(){Module["calledRun"]=true;if(ABORT)return;initRuntime();Module["onRuntimeInitialized"]?.();postRun()}if(Module["setStatus"]){Module["setStatus"]("Running...");setTimeout(()=>{setTimeout(()=>Module["setStatus"](""),1);doRun()},1)}else{doRun()}}var wasmExports;createWasm();run();

}

(function(){
function freeConfig(config, Module) {
  if ('buffer' in config) {
    Module._free(config.buffer);
  }

  if ('config' in config) {
    freeConfig(config.config, Module)
  }

  if ('transducer' in config) {
    freeConfig(config.transducer, Module)
  }

  if ('paraformer' in config) {
    freeConfig(config.paraformer, Module)
  }

  if ('zipformer2Ctc' in config) {
    freeConfig(config.zipformer2Ctc, Module)
  }

  if ('feat' in config) {
    freeConfig(config.feat, Module)
  }

  if ('model' in config) {
    freeConfig(config.model, Module)
  }

  if ('nemoCtc' in config) {
    freeConfig(config.nemoCtc, Module)
  }

  if ('toneCtc' in config) {
    freeConfig(config.toneCtc, Module)
  }

  if ('whisper' in config) {
    freeConfig(config.whisper, Module)
  }

  if ('fireRedAsr' in config) {
    freeConfig(config.fireRedAsr, Module)
  }

  if ('dolphin' in config) {
    freeConfig(config.dolphin, Module)
  }

  if ('zipformerCtc' in config) {
    freeConfig(config.zipformerCtc, Module)
  }

  if ('wenetCtc' in config) {
    freeConfig(config.wenetCtc, Module)
  }

  if ('omnilingual' in config) {
    freeConfig(config.omnilingual, Module)
  }

  if ('medasr' in config) {
    freeConfig(config.medasr, Module)
  }

  if ('fireRedAsrCtc' in config) {
    freeConfig(config.fireRedAsrCtc, Module)
  }

  if ('qwen3Asr' in config) {
    freeConfig(config.qwen3Asr, Module)
  }

  if ('cohereTranscribe' in config) {
    freeConfig(config.cohereTranscribe, Module)
  }

  if ('funasrNano' in config) {
    freeConfig(config.funasrNano, Module)
  }

  if ('moonshine' in config) {
    freeConfig(config.moonshine, Module)
  }

  if ('tdnn' in config) {
    freeConfig(config.tdnn, Module)
  }

  if ('senseVoice' in config) {
    freeConfig(config.senseVoice, Module)
  }

  if ('canary' in config) {
    freeConfig(config.canary, Module)
  }

  if ('lm' in config) {
    freeConfig(config.lm, Module)
  }

  if ('ctcFstDecoder' in config) {
    freeConfig(config.ctcFstDecoder, Module)
  }

  if ('hr' in config) {
    freeConfig(config.hr, Module)
  }

  Module._free(config.ptr);
}

// The user should free the returned pointers
function initSherpaOnnxOnlineTransducerModelConfig(config, Module) {
  const encoderLen = Module.lengthBytesUTF8(config.encoder || '') + 1;
  const decoderLen = Module.lengthBytesUTF8(config.decoder || '') + 1;
  const joinerLen = Module.lengthBytesUTF8(config.joiner || '') + 1;

  const n = encoderLen + decoderLen + joinerLen;

  const buffer = Module._malloc(n);

  const len = 3 * 4;  // 3 pointers
  const ptr = Module._malloc(len);

  let offset = 0;
  Module.stringToUTF8(config.encoder || '', buffer + offset, encoderLen);
  offset += encoderLen;

  Module.stringToUTF8(config.decoder || '', buffer + offset, decoderLen);
  offset += decoderLen;

  Module.stringToUTF8(config.joiner || '', buffer + offset, joinerLen);

  offset = 0;
  Module.setValue(ptr, buffer + offset, 'i8*');
  offset += encoderLen;

  Module.setValue(ptr + 4, buffer + offset, 'i8*');
  offset += decoderLen;

  Module.setValue(ptr + 8, buffer + offset, 'i8*');

  return {
    buffer: buffer,
    ptr: ptr,
    len: len,
  };
}

function initSherpaOnnxOnlineParaformerModelConfig(config, Module) {
  const encoderLen = Module.lengthBytesUTF8(config.encoder || '') + 1;
  const decoderLen = Module.lengthBytesUTF8(config.decoder || '') + 1;

  const n = encoderLen + decoderLen;
  const buffer = Module._malloc(n);

  const len = 2 * 4;  // 2 pointers
  const ptr = Module._malloc(len);

  let offset = 0;
  Module.stringToUTF8(config.encoder || '', buffer + offset, encoderLen);
  offset += encoderLen;

  Module.stringToUTF8(config.decoder || '', buffer + offset, decoderLen);

  offset = 0;
  Module.setValue(ptr, buffer + offset, 'i8*');
  offset += encoderLen;

  Module.setValue(ptr + 4, buffer + offset, 'i8*');

  return {
    buffer: buffer,
    ptr: ptr,
    len: len,
  };
}

function initSherpaOnnxOnlineZipformer2CtcModelConfig(config, Module) {
  const n = Module.lengthBytesUTF8(config.model || '') + 1;
  const buffer = Module._malloc(n);

  const len = 1 * 4;  // 1 pointer
  const ptr = Module._malloc(len);

  Module.stringToUTF8(config.model || '', buffer, n);

  Module.setValue(ptr, buffer, 'i8*');

  return {
    buffer: buffer,
    ptr: ptr,
    len: len,
  };
}

function initSherpaOnnxOnlineNemoCtcModelConfig(config, Module) {
  const n = Module.lengthBytesUTF8(config.model || '') + 1;
  const buffer = Module._malloc(n);

  const len = 1 * 4;  // 1 pointer
  const ptr = Module._malloc(len);

  Module.stringToUTF8(config.model || '', buffer, n);

  Module.setValue(ptr, buffer, 'i8*');

  return {
    buffer: buffer,
    ptr: ptr,
    len: len,
  };
}

function initSherpaOnnxOnlineToneCtcModelConfig(config, Module) {
  const n = Module.lengthBytesUTF8(config.model || '') + 1;
  const buffer = Module._malloc(n);

  const len = 1 * 4;  // 1 pointer
  const ptr = Module._malloc(len);

  Module.stringToUTF8(config.model || '', buffer, n);

  Module.setValue(ptr, buffer, 'i8*');

  return {
    buffer: buffer,
    ptr: ptr,
    len: len,
  };
}

function initSherpaOnnxOnlineModelConfig(config, Module) {
  if (!('transducer' in config)) {
    config.transducer = {
      encoder: '',
      decoder: '',
      joiner: '',
    };
  }

  if (!('paraformer' in config)) {
    config.paraformer = {
      encoder: '',
      decoder: '',
    };
  }

  if (!('zipformer2Ctc' in config)) {
    config.zipformer2Ctc = {
      model: '',
    };
  }

  if (!('nemoCtc' in config)) {
    config.nemoCtc = {
      model: '',
    };
  }

  if (!('toneCtc' in config)) {
    config.toneCtc = {
      model: '',
    };
  }

  if (!('tokensBuf' in config)) {
    config.tokensBuf = '';
  }

  if (!('tokensBufSize' in config)) {
    config.tokensBufSize = 0;
  }

  const transducer =
      initSherpaOnnxOnlineTransducerModelConfig(config.transducer, Module);

  const paraformer =
      initSherpaOnnxOnlineParaformerModelConfig(config.paraformer, Module);

  const zipformer2Ctc = initSherpaOnnxOnlineZipformer2CtcModelConfig(
      config.zipformer2Ctc, Module);

  const nemoCtc =
      initSherpaOnnxOnlineNemoCtcModelConfig(config.nemoCtc, Module);

  const toneCtc =
      initSherpaOnnxOnlineToneCtcModelConfig(config.toneCtc, Module);

  const len = transducer.len + paraformer.len + zipformer2Ctc.len + 9 * 4 +
      nemoCtc.len + toneCtc.len;

  const ptr = Module._malloc(len);

  let offset = 0;
  Module._CopyHeap(transducer.ptr, transducer.len, ptr + offset);
  offset += transducer.len;

  Module._CopyHeap(paraformer.ptr, paraformer.len, ptr + offset);
  offset += paraformer.len;

  Module._CopyHeap(zipformer2Ctc.ptr, zipformer2Ctc.len, ptr + offset);
  offset += zipformer2Ctc.len;

  const tokensLen = Module.lengthBytesUTF8(config.tokens || '') + 1;
  const providerLen = Module.lengthBytesUTF8(config.provider || 'cpu') + 1;
  const modelTypeLen = Module.lengthBytesUTF8(config.modelType || '') + 1;
  const modelingUnitLen = Module.lengthBytesUTF8(config.modelingUnit || '') + 1;
  const bpeVocabLen = Module.lengthBytesUTF8(config.bpeVocab || '') + 1;
  const tokensBufLen = Module.lengthBytesUTF8(config.tokensBuf || '') + 1;

  const bufferLen = tokensLen + providerLen + modelTypeLen + modelingUnitLen +
      bpeVocabLen + tokensBufLen;
  const buffer = Module._malloc(bufferLen);

  offset = 0;
  Module.stringToUTF8(config.tokens || '', buffer, tokensLen);
  offset += tokensLen;

  Module.stringToUTF8(config.provider || 'cpu', buffer + offset, providerLen);
  offset += providerLen;

  Module.stringToUTF8(config.modelType || '', buffer + offset, modelTypeLen);
  offset += modelTypeLen;

  Module.stringToUTF8(
      config.modelingUnit || '', buffer + offset, modelingUnitLen);
  offset += modelingUnitLen;

  Module.stringToUTF8(config.bpeVocab || '', buffer + offset, bpeVocabLen);
  offset += bpeVocabLen;

  Module.stringToUTF8(config.tokensBuf || '', buffer + offset, tokensBufLen);
  offset += tokensBufLen;

  offset = transducer.len + paraformer.len + zipformer2Ctc.len;
  Module.setValue(ptr + offset, buffer, 'i8*');  // tokens
  offset += 4;

  Module.setValue(ptr + offset, config.numThreads || 1, 'i32');
  offset += 4;

  Module.setValue(ptr + offset, buffer + tokensLen, 'i8*');  // provider
  offset += 4;

  Module.setValue(ptr + offset, config.debug ?? 1, 'i32');
  offset += 4;

  Module.setValue(
      ptr + offset, buffer + tokensLen + providerLen, 'i8*');  // modelType
  offset += 4;

  Module.setValue(
      ptr + offset, buffer + tokensLen + providerLen + modelTypeLen,
      'i8*');  // modelingUnit
  offset += 4;

  Module.setValue(
      ptr + offset,
      buffer + tokensLen + providerLen + modelTypeLen + modelingUnitLen,
      'i8*');  // bpeVocab
  offset += 4;

  Module.setValue(
      ptr + offset,
      buffer + tokensLen + providerLen + modelTypeLen + modelingUnitLen +
          bpeVocabLen,
      'i8*');  // tokens_buf
  offset += 4;

  Module.setValue(ptr + offset, config.tokensBufSize || 0, 'i32');
  offset += 4;

  Module._CopyHeap(nemoCtc.ptr, nemoCtc.len, ptr + offset);
  offset += nemoCtc.len;

  Module._CopyHeap(toneCtc.ptr, toneCtc.len, ptr + offset);
  offset += toneCtc.len;

  return {
    buffer: buffer,
    ptr: ptr,
    len: len,
    transducer: transducer,
    paraformer: paraformer,
    zipformer2Ctc: zipformer2Ctc,
    nemoCtc: nemoCtc,
    toneCtc: toneCtc,
  };
}

function initSherpaOnnxFeatureConfig(config, Module) {
  const len = 2 * 4;  // 2 pointers
  const ptr = Module._malloc(len);

  Module.setValue(ptr, config.sampleRate || 16000, 'i32');
  Module.setValue(ptr + 4, config.featureDim || 80, 'i32');
  return {ptr: ptr, len: len};
}

function initSherpaOnnxHomophoneReplacerConfig(config, Module) {
  const len = 3 * 4;
  const ptr = Module._malloc(len);

  const dictDir = '';

  const dictDirLen = Module.lengthBytesUTF8(dictDir) + 1;
  const lexiconLen = Module.lengthBytesUTF8(config.lexicon || '') + 1;
  const ruleFstsLen = Module.lengthBytesUTF8(config.ruleFsts || '') + 1;

  const bufferLen = dictDirLen + lexiconLen + ruleFstsLen;

  const buffer = Module._malloc(bufferLen);
  let offset = 0
  Module.stringToUTF8(dictDir, buffer + offset, dictDirLen);
  offset += dictDirLen;

  Module.stringToUTF8(config.lexicon || '', buffer + offset, lexiconLen);
  offset += lexiconLen;

  Module.stringToUTF8(config.ruleFsts || '', buffer + offset, ruleFstsLen);
  offset += ruleFstsLen;

  Module.setValue(ptr, buffer, 'i8*');
  Module.setValue(ptr + 4, buffer + dictDirLen, 'i8*');
  Module.setValue(ptr + 8, buffer + dictDirLen + lexiconLen, 'i8*');

  return {ptr: ptr, len: len, buffer: buffer};
}

function initSherpaOnnxOnlineCtcFstDecoderConfig(config, Module) {
  const len = 2 * 4;
  const ptr = Module._malloc(len);

  const graphLen = Module.lengthBytesUTF8(config.graph || '') + 1;
  const buffer = Module._malloc(graphLen);
  Module.stringToUTF8(config.graph, buffer, graphLen);

  Module.setValue(ptr, buffer, 'i8*');
  Module.setValue(ptr + 4, config.maxActive || 3000, 'i32');
  return {ptr: ptr, len: len, buffer: buffer};
}

function initSherpaOnnxOnlineRecognizerConfig(config, Module) {
  if (!('featConfig' in config)) {
    config.featConfig = {
      sampleRate: 16000,
      featureDim: 80,
    };
  }

  if (!('ctcFstDecoderConfig' in config)) {
    config.ctcFstDecoderConfig = {
      graph: '',
      maxActive: 3000,
    };
  }

  if (!('hotwordsBuf' in config)) {
    config.hotwordsBuf = '';
  }

  if (!('hotwordsBufSize' in config)) {
    config.hotwordsBufSize = 0;
  }

  if (!('hr' in config)) {
    config.hr = {
      lexicon: '',
      ruleFsts: '',
    };
  }

  const feat = initSherpaOnnxFeatureConfig(config.featConfig, Module);
  const model = initSherpaOnnxOnlineModelConfig(config.modelConfig, Module);
  const ctcFstDecoder = initSherpaOnnxOnlineCtcFstDecoderConfig(
      config.ctcFstDecoderConfig, Module)
  const hr = initSherpaOnnxHomophoneReplacerConfig(config.hr, Module);

  const len = feat.len + model.len + 8 * 4 + ctcFstDecoder.len + 5 * 4 + hr.len;
  const ptr = Module._malloc(len);

  let offset = 0;
  Module._CopyHeap(feat.ptr, feat.len, ptr + offset);
  offset += feat.len;

  Module._CopyHeap(model.ptr, model.len, ptr + offset);
  offset += model.len;

  const decodingMethodLen =
      Module.lengthBytesUTF8(config.decodingMethod || 'greedy_search') + 1;
  const hotwordsFileLen = Module.lengthBytesUTF8(config.hotwordsFile || '') + 1;
  const ruleFstsFileLen = Module.lengthBytesUTF8(config.ruleFsts || '') + 1;
  const ruleFarsFileLen = Module.lengthBytesUTF8(config.ruleFars || '') + 1;
  const hotwordsBufLen = Module.lengthBytesUTF8(config.hotwordsBuf || '') + 1;
  const bufferLen = decodingMethodLen + hotwordsFileLen + ruleFstsFileLen +
      ruleFarsFileLen + hotwordsBufLen;
  const buffer = Module._malloc(bufferLen);

  offset = 0;
  Module.stringToUTF8(
      config.decodingMethod || 'greedy_search', buffer, decodingMethodLen);
  offset += decodingMethodLen;

  Module.stringToUTF8(
      config.hotwordsFile || '', buffer + offset, hotwordsFileLen);
  offset += hotwordsFileLen;

  Module.stringToUTF8(config.ruleFsts || '', buffer + offset, ruleFstsFileLen);
  offset += ruleFstsFileLen;

  Module.stringToUTF8(config.ruleFars || '', buffer + offset, ruleFarsFileLen);
  offset += ruleFarsFileLen;

  Module.stringToUTF8(
      config.hotwordsBuf || '', buffer + offset, hotwordsBufLen);
  offset += hotwordsBufLen;

  offset = feat.len + model.len;
  Module.setValue(ptr + offset, buffer, 'i8*');  // decoding method
  offset += 4;

  Module.setValue(ptr + offset, config.maxActivePaths || 4, 'i32');
  offset += 4;

  Module.setValue(ptr + offset, config.enableEndpoint || 0, 'i32');
  offset += 4;

  Module.setValue(ptr + offset, config.rule1MinTrailingSilence || 2.4, 'float');
  offset += 4;

  Module.setValue(ptr + offset, config.rule2MinTrailingSilence || 1.2, 'float');
  offset += 4;

  Module.setValue(ptr + offset, config.rule3MinUtteranceLength || 20, 'float');
  offset += 4;

  Module.setValue(ptr + offset, buffer + decodingMethodLen, 'i8*');
  offset += 4;

  Module.setValue(ptr + offset, config.hotwordsScore || 1.5, 'float');
  offset += 4;

  Module._CopyHeap(ctcFstDecoder.ptr, ctcFstDecoder.len, ptr + offset);
  offset += ctcFstDecoder.len;

  Module.setValue(
      ptr + offset, buffer + decodingMethodLen + hotwordsFileLen, 'i8*');
  offset += 4;

  Module.setValue(
      ptr + offset,
      buffer + decodingMethodLen + hotwordsFileLen + ruleFstsFileLen, 'i8*');
  offset += 4;

  Module.setValue(ptr + offset, config.blankPenalty || 0, 'float');
  offset += 4;

  Module.setValue(
      ptr + offset,
      buffer + decodingMethodLen + hotwordsFileLen + ruleFstsFileLen +
          ruleFarsFileLen,
      'i8*');
  offset += 4;

  Module.setValue(ptr + offset, config.hotwordsBufSize || 0, 'i32');
  offset += 4;

  Module._CopyHeap(hr.ptr, hr.len, ptr + offset);
  offset += hr.len;

  return {
    buffer: buffer,
    ptr: ptr,
    len: len,
    feat: feat,
    model: model,
    ctcFstDecoder: ctcFstDecoder,
    hr: hr,
  };
}

function createOnlineRecognizer(Module, myConfig) {
  const onlineTransducerModelConfig = {
    encoder: '',
    decoder: '',
    joiner: '',
  };

  const onlineParaformerModelConfig = {
    encoder: '',
    decoder: '',
  };

  const onlineZipformer2CtcModelConfig = {
    model: '',
  };

  const onlineNemoCtcModelConfig = {
    model: '',
  };

  const onlineToneCtcModelConfig = {
    model: '',
  };

  let type = 0;

  switch (type) {
    case 0:
      // transducer
      onlineTransducerModelConfig.encoder = './encoder.onnx';
      onlineTransducerModelConfig.decoder = './decoder.onnx';
      onlineTransducerModelConfig.joiner = './joiner.onnx';
      break;
    case 1:
      // paraformer
      onlineParaformerModelConfig.encoder = './encoder.onnx';
      onlineParaformerModelConfig.decoder = './decoder.onnx';
      break;
    case 2:
      // zipformer2Ctc
      onlineZipformer2CtcModelConfig.model = './encoder.onnx';
      break;
    case 3:
      // nemoCtc
      onlineNemoCtcModelConfig.model = './nemo-ctc.onnx';
      break;
    case 4:
      // toneCtc
      onlineToneCtcModelConfig.model = './tone-ctc.onnx';
      break;
  }


  const onlineModelConfig = {
    transducer: onlineTransducerModelConfig,
    paraformer: onlineParaformerModelConfig,
    zipformer2Ctc: onlineZipformer2CtcModelConfig,
    nemoCtc: onlineNemoCtcModelConfig,
    toneCtc: onlineToneCtcModelConfig,
    tokens: './tokens.txt',
    numThreads: 1,
    provider: 'cpu',
    debug: 1,
    modelType: '',
    modelingUnit: 'cjkchar',
    bpeVocab: '',
  };

  const featureConfig = {
    sampleRate: 16000,  // it is ignored when toneCtc is used
    featureDim: 80,     // it is ignored when toneCtc is used
  };

  let recognizerConfig = {
    featConfig: featureConfig,
    modelConfig: onlineModelConfig,
    decodingMethod: 'greedy_search',
    maxActivePaths: 4,
    enableEndpoint: 1,
    rule1MinTrailingSilence: 2.4,
    rule2MinTrailingSilence: 1.2,
    rule3MinUtteranceLength: 20,
    hotwordsFile: '',
    hotwordsScore: 1.5,
    ctcFstDecoderConfig: {
      graph: '',
      maxActive: 3000,
    },
    ruleFsts: '',
    ruleFars: '',
  };
  if (myConfig) {
    /* Merge the caller's fields over the defaults. This used to be
       `recognizerConfig = myConfig`, which replaced the whole object and silently zeroed
       enableEndpoint, the endpoint rules, maxActivePaths and hotwords for every caller that
       passed a partial config. */
    const mc = myConfig.modelConfig || {};
    recognizerConfig = {
      ...recognizerConfig,
      ...myConfig,
      featConfig: {...featureConfig, ...(myConfig.featConfig || {})},
      modelConfig: {
        ...onlineModelConfig,
        ...mc,
        transducer: {...onlineTransducerModelConfig, ...(mc.transducer || {})},
        paraformer: {...onlineParaformerModelConfig, ...(mc.paraformer || {})},
        zipformer2Ctc: {...onlineZipformer2CtcModelConfig, ...(mc.zipformer2Ctc || {})},
        nemoCtc: {...onlineNemoCtcModelConfig, ...(mc.nemoCtc || {})},
        toneCtc: {...onlineToneCtcModelConfig, ...(mc.toneCtc || {})},
      },
      ctcFstDecoderConfig: {...recognizerConfig.ctcFstDecoderConfig, ...(myConfig.ctcFstDecoderConfig || {})},
    };
  }

  return new OnlineRecognizer(recognizerConfig, Module);
}

function initSherpaOnnxOfflineTransducerModelConfig(config, Module) {
  const encoderLen = Module.lengthBytesUTF8(config.encoder || '') + 1;
  const decoderLen = Module.lengthBytesUTF8(config.decoder || '') + 1;
  const joinerLen = Module.lengthBytesUTF8(config.joiner || '') + 1;

  const n = encoderLen + decoderLen + joinerLen;

  const buffer = Module._malloc(n);

  const len = 3 * 4;  // 3 pointers
  const ptr = Module._malloc(len);

  let offset = 0;
  Module.stringToUTF8(config.encoder || '', buffer + offset, encoderLen);
  offset += encoderLen;

  Module.stringToUTF8(config.decoder || '', buffer + offset, decoderLen);
  offset += decoderLen;

  Module.stringToUTF8(config.joiner || '', buffer + offset, joinerLen);

  offset = 0;
  Module.setValue(ptr, buffer + offset, 'i8*');
  offset += encoderLen;

  Module.setValue(ptr + 4, buffer + offset, 'i8*');
  offset += decoderLen;

  Module.setValue(ptr + 8, buffer + offset, 'i8*');

  return {
    buffer: buffer,
    ptr: ptr,
    len: len,
  };
}

function initSherpaOnnxOfflineParaformerModelConfig(config, Module) {
  const n = Module.lengthBytesUTF8(config.model || '') + 1;

  const buffer = Module._malloc(n);

  const len = 1 * 4;  // 1 pointer
  const ptr = Module._malloc(len);

  Module.stringToUTF8(config.model || '', buffer, n);

  Module.setValue(ptr, buffer, 'i8*');

  return {
    buffer: buffer,
    ptr: ptr,
    len: len,
  };
}

function initSherpaOnnxOfflineNemoEncDecCtcModelConfig(config, Module) {
  const n = Module.lengthBytesUTF8(config.model || '') + 1;

  const buffer = Module._malloc(n);

  const len = 1 * 4;  // 1 pointer
  const ptr = Module._malloc(len);

  Module.stringToUTF8(config.model || '', buffer, n);

  Module.setValue(ptr, buffer, 'i8*');

  return {
    buffer: buffer,
    ptr: ptr,
    len: len,
  };
}

function initSherpaOnnxOfflineDolphinModelConfig(config, Module) {
  const n = Module.lengthBytesUTF8(config.model || '') + 1;

  const buffer = Module._malloc(n);

  const len = 1 * 4;  // 1 pointer
  const ptr = Module._malloc(len);

  Module.stringToUTF8(config.model || '', buffer, n);

  Module.setValue(ptr, buffer, 'i8*');

  return {
    buffer: buffer,
    ptr: ptr,
    len: len,
  };
}

function initSherpaOnnxOfflineZipformerCtcModelConfig(config, Module) {
  const n = Module.lengthBytesUTF8(config.model || '') + 1;

  const buffer = Module._malloc(n);

  const len = 1 * 4;  // 1 pointer
  const ptr = Module._malloc(len);

  Module.stringToUTF8(config.model || '', buffer, n);

  Module.setValue(ptr, buffer, 'i8*');

  return {
    buffer: buffer,
    ptr: ptr,
    len: len,
  };
}

function initSherpaOnnxOfflineWenetCtcModelConfig(config, Module) {
  const n = Module.lengthBytesUTF8(config.model || '') + 1;

  const buffer = Module._malloc(n);

  const len = 1 * 4;  // 1 pointer
  const ptr = Module._malloc(len);

  Module.stringToUTF8(config.model || '', buffer, n);

  Module.setValue(ptr, buffer, 'i8*');

  return {
    buffer: buffer,
    ptr: ptr,
    len: len,
  };
}

function initSherpaOnnxOfflineOmnilingualAsrCtcModelConfig(config, Module) {
  const n = Module.lengthBytesUTF8(config.model || '') + 1;

  const buffer = Module._malloc(n);

  const len = 1 * 4;  // 1 pointer
  const ptr = Module._malloc(len);

  Module.stringToUTF8(config.model || '', buffer, n);

  Module.setValue(ptr, buffer, 'i8*');

  return {
    buffer: buffer,
    ptr: ptr,
    len: len,
  };
}

function initSherpaOnnxOfflineMedAsrCtcModelConfig(config, Module) {
  const n = Module.lengthBytesUTF8(config.model || '') + 1;

  const buffer = Module._malloc(n);

  const len = 1 * 4;  // 1 pointer
  const ptr = Module._malloc(len);

  Module.stringToUTF8(config.model || '', buffer, n);

  Module.setValue(ptr, buffer, 'i8*');

  return {
    buffer: buffer,
    ptr: ptr,
    len: len,
  };
}

function initSherpaOnnxOfflineFireRedAsrCtcModelConfig(config, Module) {
  const n = Module.lengthBytesUTF8(config.model || '') + 1;

  const buffer = Module._malloc(n);

  const len = 1 * 4;  // 1 pointer
  const ptr = Module._malloc(len);

  Module.stringToUTF8(config.model || '', buffer, n);

  Module.setValue(ptr, buffer, 'i8*');

  return {
    buffer: buffer,
    ptr: ptr,
    len: len,
  };
}

function initSherpaOnnxOfflineFunAsrNanoModelConfig(config, Module) {
  const encoderAdaptorLen =
      Module.lengthBytesUTF8(config.encoderAdaptor || '') + 1;
  const llmLen = Module.lengthBytesUTF8(config.llm || '') + 1;
  const embeddingLen = Module.lengthBytesUTF8(config.embedding || '') + 1;
  const tokenizerLen = Module.lengthBytesUTF8(config.tokenizer || '') + 1;
  const systemPromptLen =
      Module.lengthBytesUTF8(
          config.systemPrompt || 'You are a helpful assistant.') +
      1;
  const userPromptLen =
      Module.lengthBytesUTF8(config.userPrompt || '语音转写：') + 1;
  const languageLen = Module.lengthBytesUTF8(config.language || '') + 1;
  const hotwordsLen = Module.lengthBytesUTF8(config.hotwords || '') + 1;

  const n = encoderAdaptorLen + llmLen + embeddingLen + tokenizerLen +
      systemPromptLen + userPromptLen + languageLen + hotwordsLen;

  const buffer = Module._malloc(n);

  const len = 13 * 4;  // 8 pointers + 3 int + 2 float
  const ptr = Module._malloc(len);

  let offset = 0;
  Module.stringToUTF8(
      config.encoderAdaptor || '', buffer + offset, encoderAdaptorLen);
  offset += encoderAdaptorLen;

  Module.stringToUTF8(config.llm || '', buffer + offset, llmLen);
  offset += llmLen;

  Module.stringToUTF8(config.embedding || '', buffer + offset, embeddingLen);
  offset += embeddingLen;

  Module.stringToUTF8(config.tokenizer || '', buffer + offset, tokenizerLen);
  offset += tokenizerLen;

  Module.stringToUTF8(
      config.systemPrompt || 'You are a helpful assistant.', buffer + offset,
      systemPromptLen);
  offset += systemPromptLen;

  Module.stringToUTF8(
      config.userPrompt || '语音转写：', buffer + offset, userPromptLen);
  offset += userPromptLen;

  Module.stringToUTF8(config.language || '', buffer + offset, languageLen);
  offset += languageLen;

  Module.stringToUTF8(config.hotwords || '', buffer + offset, hotwordsLen);
  offset += hotwordsLen;

  offset = 0;
  Module.setValue(ptr + 0 * 4, buffer + offset, 'i8*');
  offset += encoderAdaptorLen;

  Module.setValue(ptr + 1 * 4, buffer + offset, 'i8*');
  offset += llmLen;

  Module.setValue(ptr + 2 * 4, buffer + offset, 'i8*');
  offset += embeddingLen;

  Module.setValue(ptr + 3 * 4, buffer + offset, 'i8*');
  offset += tokenizerLen;

  Module.setValue(ptr + 4 * 4, buffer + offset, 'i8*');
  offset += systemPromptLen;

  Module.setValue(ptr + 5 * 4, buffer + offset, 'i8*');
  offset += userPromptLen;

  Module.setValue(ptr + 6 * 4, config.maxNewTokens || 512, 'i32');
  Module.setValue(ptr + 7 * 4, config.temperature || 1e-6, 'float');
  Module.setValue(ptr + 8 * 4, config.topP || 0.8, 'float');
  Module.setValue(ptr + 9 * 4, config.seed || 42, 'i32');
  Module.setValue(ptr + 10 * 4, buffer + offset, 'i8*');
  offset += languageLen;
  Module.setValue(ptr + 11 * 4, config.itn || 0, 'i32');
  Module.setValue(ptr + 12 * 4, buffer + offset, 'i8*');
  offset += hotwordsLen;

  return {
    buffer: buffer,
    ptr: ptr,
    len: len,
  };
}

function initSherpaOnnxOfflineQwen3AsrModelConfig(config, Module) {
  const convFrontendLen = Module.lengthBytesUTF8(config.convFrontend || '') + 1;
  const encoderLen = Module.lengthBytesUTF8(config.encoder || '') + 1;
  const decoderLen = Module.lengthBytesUTF8(config.decoder || '') + 1;
  const tokenizerLen = Module.lengthBytesUTF8(config.tokenizer || '') + 1;
  const hotwordsLen = Module.lengthBytesUTF8(config.hotwords || '') + 1;

  const n = convFrontendLen + encoderLen + decoderLen + tokenizerLen +
      hotwordsLen;
  const buffer = Module._malloc(n);

  const len = 10 * 4;
  const ptr = Module._malloc(len);

  let offset = 0;
  Module.stringToUTF8(
      config.convFrontend || '', buffer + offset, convFrontendLen);
  offset += convFrontendLen;

  Module.stringToUTF8(config.encoder || '', buffer + offset, encoderLen);
  offset += encoderLen;

  Module.stringToUTF8(config.decoder || '', buffer + offset, decoderLen);
  offset += decoderLen;

  Module.stringToUTF8(config.tokenizer || '', buffer + offset, tokenizerLen);
  offset += tokenizerLen;

  Module.stringToUTF8(config.hotwords || '', buffer + offset, hotwordsLen);
  offset += hotwordsLen;

  offset = 0;
  Module.setValue(ptr + 0 * 4, buffer + offset, 'i8*');
  offset += convFrontendLen;

  Module.setValue(ptr + 1 * 4, buffer + offset, 'i8*');
  offset += encoderLen;

  Module.setValue(ptr + 2 * 4, buffer + offset, 'i8*');
  offset += decoderLen;

  Module.setValue(ptr + 3 * 4, buffer + offset, 'i8*');
  offset += tokenizerLen;

  Module.setValue(ptr + 4 * 4, config.maxTotalLen || 512, 'i32');
  Module.setValue(ptr + 5 * 4, config.maxNewTokens || 128, 'i32');
  Module.setValue(ptr + 6 * 4, config.temperature || 1e-6, 'float');
  Module.setValue(ptr + 7 * 4, config.topP || 0.8, 'float');
  Module.setValue(ptr + 8 * 4, config.seed || 42, 'i32');
  Module.setValue(ptr + 9 * 4, buffer + offset, 'i8*');
  offset += hotwordsLen;

  return {
    buffer: buffer,
    ptr: ptr,
    len: len,
  };
}

function initSherpaOnnxOfflineWhisperModelConfig(config, Module) {
  const encoderLen = Module.lengthBytesUTF8(config.encoder || '') + 1;
  const decoderLen = Module.lengthBytesUTF8(config.decoder || '') + 1;
  const languageLen = Module.lengthBytesUTF8(config.language || '') + 1;
  const taskLen = Module.lengthBytesUTF8(config.task || '') + 1;

  const n = encoderLen + decoderLen + languageLen + taskLen;
  const buffer = Module._malloc(n);

  const len = 7 * 4;  // 4 pointers + 3 int32
  const ptr = Module._malloc(len);

  let offset = 0;
  Module.stringToUTF8(config.encoder || '', buffer + offset, encoderLen);
  offset += encoderLen;

  Module.stringToUTF8(config.decoder || '', buffer + offset, decoderLen);
  offset += decoderLen;

  Module.stringToUTF8(config.language || '', buffer + offset, languageLen);
  offset += languageLen;

  Module.stringToUTF8(config.task || '', buffer + offset, taskLen);

  offset = 0;
  Module.setValue(ptr, buffer + offset, 'i8*');
  offset += encoderLen;

  Module.setValue(ptr + 4, buffer + offset, 'i8*');
  offset += decoderLen;

  Module.setValue(ptr + 8, buffer + offset, 'i8*');
  offset += languageLen;

  Module.setValue(ptr + 12, buffer + offset, 'i8*');
  offset += taskLen;

  Module.setValue(ptr + 16, config.tailPaddings || 2000, 'i32');
  Module.setValue(ptr + 20, config.enableTokenTimestamps || 0, 'i32');
  Module.setValue(ptr + 24, config.enableSegmentTimestamps || 0, 'i32');

  return {
    buffer: buffer,
    ptr: ptr,
    len: len,
  };
}

function initSherpaOnnxOfflineCanaryModelConfig(config, Module) {
  const encoderLen = Module.lengthBytesUTF8(config.encoder || '') + 1;
  const decoderLen = Module.lengthBytesUTF8(config.decoder || '') + 1;
  const srcLangLen = Module.lengthBytesUTF8(config.srcLang || '') + 1;
  const tgtLangLen = Module.lengthBytesUTF8(config.tgtLang || '') + 1;

  const n = encoderLen + decoderLen + srcLangLen + tgtLangLen;
  const buffer = Module._malloc(n);

  const len = 5 * 4;  // 4 pointers + 1 int32
  const ptr = Module._malloc(len);

  let offset = 0;
  Module.stringToUTF8(config.encoder || '', buffer + offset, encoderLen);
  offset += encoderLen;

  Module.stringToUTF8(config.decoder || '', buffer + offset, decoderLen);
  offset += decoderLen;

  Module.stringToUTF8(config.srcLang || '', buffer + offset, srcLangLen);
  offset += srcLangLen;

  Module.stringToUTF8(config.tgtLang || '', buffer + offset, tgtLangLen);
  offset += tgtLangLen;

  offset = 0;
  Module.setValue(ptr, buffer + offset, 'i8*');
  offset += encoderLen;

  Module.setValue(ptr + 4, buffer + offset, 'i8*');
  offset += decoderLen;

  Module.setValue(ptr + 8, buffer + offset, 'i8*');
  offset += srcLangLen;

  Module.setValue(ptr + 12, buffer + offset, 'i8*');
  offset += tgtLangLen;

  Module.setValue(ptr + 16, config.usePnc ?? 1, 'i32');

  return {
    buffer: buffer,
    ptr: ptr,
    len: len,
  };
}

function initSherpaOnnxOfflineMoonshineModelConfig(config, Module) {
  const preprocessorLen = Module.lengthBytesUTF8(config.preprocessor || '') + 1;
  const encoderLen = Module.lengthBytesUTF8(config.encoder || '') + 1;
  const uncachedDecoderLen =
      Module.lengthBytesUTF8(config.uncachedDecoder || '') + 1;
  const cachedDecoderLen =
      Module.lengthBytesUTF8(config.cachedDecoder || '') + 1;
  const mergedDecoderLen =
      Module.lengthBytesUTF8(config.mergedDecoder || '') + 1;

  const n = preprocessorLen + encoderLen + uncachedDecoderLen +
      cachedDecoderLen + mergedDecoderLen;
  const buffer = Module._malloc(n);

  const len = 5 * 4;  // 5 pointers
  const ptr = Module._malloc(len);

  let offset = 0;
  Module.stringToUTF8(
      config.preprocessor || '', buffer + offset, preprocessorLen);
  offset += preprocessorLen;

  Module.stringToUTF8(config.encoder || '', buffer + offset, encoderLen);
  offset += encoderLen;

  Module.stringToUTF8(
      config.uncachedDecoder || '', buffer + offset, uncachedDecoderLen);
  offset += uncachedDecoderLen;

  Module.stringToUTF8(
      config.cachedDecoder || '', buffer + offset, cachedDecoderLen);
  offset += cachedDecoderLen;

  Module.stringToUTF8(
      config.mergedDecoder || '', buffer + offset, mergedDecoderLen);
  offset += mergedDecoderLen;

  offset = 0;
  Module.setValue(ptr, buffer + offset, 'i8*');
  offset += preprocessorLen;

  Module.setValue(ptr + 4, buffer + offset, 'i8*');
  offset += encoderLen;

  Module.setValue(ptr + 8, buffer + offset, 'i8*');
  offset += uncachedDecoderLen;

  Module.setValue(ptr + 12, buffer + offset, 'i8*');
  offset += cachedDecoderLen;

  Module.setValue(ptr + 16, buffer + offset, 'i8*');
  offset += mergedDecoderLen;

  return {
    buffer: buffer,
    ptr: ptr,
    len: len,
  };
}

function initSherpaOnnxOfflineFireRedAsrModelConfig(config, Module) {
  const encoderLen = Module.lengthBytesUTF8(config.encoder || '') + 1;
  const decoderLen = Module.lengthBytesUTF8(config.decoder || '') + 1;

  const n = encoderLen + decoderLen;
  const buffer = Module._malloc(n);

  const len = 2 * 4;  // 2 pointers
  const ptr = Module._malloc(len);

  let offset = 0;
  Module.stringToUTF8(config.encoder || '', buffer + offset, encoderLen);
  offset += encoderLen;

  Module.stringToUTF8(config.decoder || '', buffer + offset, decoderLen);
  offset += decoderLen;

  offset = 0;
  Module.setValue(ptr, buffer + offset, 'i8*');
  offset += encoderLen;

  Module.setValue(ptr + 4, buffer + offset, 'i8*');
  offset += decoderLen;

  return {
    buffer: buffer,
    ptr: ptr,
    len: len,
  };
}

function initSherpaOnnxOfflineTdnnModelConfig(config, Module) {
  const n = Module.lengthBytesUTF8(config.model || '') + 1;
  const buffer = Module._malloc(n);

  const len = 1 * 4;  // 1 pointer
  const ptr = Module._malloc(len);

  Module.stringToUTF8(config.model || '', buffer, n);

  Module.setValue(ptr, buffer, 'i8*');

  return {
    buffer: buffer,
    ptr: ptr,
    len: len,
  };
}

function initSherpaOnnxOfflineCohereTranscribeModelConfig(config, Module) {
  const encoderLen = Module.lengthBytesUTF8(config.encoder || '') + 1;
  const decoderLen = Module.lengthBytesUTF8(config.decoder || '') + 1;
  const languageLen = Module.lengthBytesUTF8(config.language || '') + 1;

  const n = encoderLen + decoderLen + languageLen;
  const buffer = Module._malloc(n);

  const len = 5 * 4;  // 3 pointers + 2 ints
  const ptr = Module._malloc(len);

  let offset = 0;
  Module.stringToUTF8(config.encoder || '', buffer + offset, encoderLen);
  offset += encoderLen;

  Module.stringToUTF8(config.decoder || '', buffer + offset, decoderLen);
  offset += decoderLen;

  Module.stringToUTF8(config.language || '', buffer + offset, languageLen);
  offset += languageLen;

  offset = 0;
  Module.setValue(ptr, buffer + offset, 'i8*');
  offset += encoderLen;

  Module.setValue(ptr + 4, buffer + offset, 'i8*');
  offset += decoderLen;

  Module.setValue(ptr + 8, buffer + offset, 'i8*');
  offset += languageLen;

  Module.setValue(ptr + 12, config.usePunct ?? 1, 'i32');
  Module.setValue(ptr + 16, config.useItn ?? 1, 'i32');

  return {
    buffer: buffer,
    ptr: ptr,
    len: len,
  };
}

function initSherpaOnnxOfflineSenseVoiceModelConfig(config, Module) {
  const modelLen = Module.lengthBytesUTF8(config.model || '') + 1;
  const languageLen = Module.lengthBytesUTF8(config.language || '') + 1;

  // useItn is a integer with 4 bytes
  const n = modelLen + languageLen;
  const buffer = Module._malloc(n);

  const len = 3 * 4;  // 2 pointers + 1 int
  const ptr = Module._malloc(len);

  let offset = 0;
  Module.stringToUTF8(config.model || '', buffer + offset, modelLen);
  offset += modelLen;

  Module.stringToUTF8(config.language || '', buffer + offset, languageLen);
  offset += languageLen;

  offset = 0;
  Module.setValue(ptr, buffer + offset, 'i8*');
  offset += modelLen;

  Module.setValue(ptr + 4, buffer + offset, 'i8*');
  offset += languageLen;

  Module.setValue(ptr + 8, config.useInverseTextNormalization ?? 0, 'i32');

  return {
    buffer: buffer,
    ptr: ptr,
    len: len,
  };
}

function initSherpaOnnxOfflineLMConfig(config, Module) {
  const n = Module.lengthBytesUTF8(config.model || '') + 1;
  const buffer = Module._malloc(n);

  const len = 2 * 4;
  const ptr = Module._malloc(len);

  Module.stringToUTF8(config.model || '', buffer, n);
  Module.setValue(ptr, buffer, 'i8*');
  Module.setValue(ptr + 4, config.scale || 1, 'float');

  return {
    buffer: buffer,
    ptr: ptr,
    len: len,
  };
}

function initSherpaOnnxOfflineModelConfig(config, Module) {
  if (!('transducer' in config)) {
    config.transducer = {
      encoder: '',
      decoder: '',
      joiner: '',
    };
  }

  if (!('paraformer' in config)) {
    config.paraformer = {
      model: '',
    };
  }

  if (!('nemoCtc' in config)) {
    config.nemoCtc = {
      model: '',
    };
  }

  if (!('dolphin' in config)) {
    config.dolphin = {
      model: '',
    };
  }

  if (!('zipformerCtc' in config)) {
    config.zipformerCtc = {
      model: '',
    };
  }

  if (!('wenetCtc' in config)) {
    config.wenetCtc = {
      model: '',
    };
  }

  if (!('omnilingual' in config)) {
    config.omnilingual = {
      model: '',
    };
  }

  if (!('medasr' in config)) {
    config.medasr = {
      model: '',
    };
  }

  if (!('fireRedAsrCtc' in config)) {
    config.fireRedAsrCtc = {
      model: '',
    };
  }

  if (!('qwen3Asr' in config)) {
    config.qwen3Asr = {
      convFrontend: '',
      encoder: '',
      decoder: '',
      tokenizer: '',
      maxTotalLen: 512,
      maxNewTokens: 128,
      temperature: 1e-6,
      topP: 0.8,
      seed: 42,
      hotwords: '',
    };
  }

  if (!('cohereTranscribe' in config)) {
    config.cohereTranscribe = {
      encoder: '',
      decoder: '',
      language: '',
      usePunct: 1,
      useItn: 1,
    };
  }

  if (!('funasrNano' in config)) {
    config.funasrNano = {
      encoderAdaptor: '',
      llm: '',
      embedding: '',
      tokenizer: '',
      systemPrompt: 'You are a helpful assistant.',
      userPrompt: '语音转写：',
      maxNewTokens: 512,
      temperature: 1e-6,
      topP: 0.8,
      seed: 42,
      language: '',
      itn: 0,
      hotwords: '',
    };
  }

  if (!('whisper' in config)) {
    config.whisper = {
      encoder: '',
      decoder: '',
      language: '',
      task: '',
      tailPaddings: -1,
      enableTokenTimestamps: 0,
      enableSegmentTimestamps: 0,
    };
  }

  if (!('moonshine' in config)) {
    config.moonshine = {
      preprocessor: '',
      encoder: '',
      uncachedDecoder: '',
      cachedDecoder: '',
      mergedDecoder: '',
    };
  }

  if (!('fireRedAsr' in config)) {
    config.fireRedAsr = {
      encoder: '',
      decoder: '',
    };
  }

  if (!('tdnn' in config)) {
    config.tdnn = {
      model: '',
    };
  }

  if (!('senseVoice' in config)) {
    config.senseVoice = {
      model: '',
      language: '',
      useInverseTextNormalization: 0,
    };
  }

  if (!('canary' in config)) {
    config.canary = {
      encoder: '',
      decoder: '',
      srcLang: '',
      tgtLang: '',
      usePnc: 1,
    };
  }

  const transducer =
      initSherpaOnnxOfflineTransducerModelConfig(config.transducer, Module);

  const paraformer =
      initSherpaOnnxOfflineParaformerModelConfig(config.paraformer, Module);

  const nemoCtc =
      initSherpaOnnxOfflineNemoEncDecCtcModelConfig(config.nemoCtc, Module);

  const whisper =
      initSherpaOnnxOfflineWhisperModelConfig(config.whisper, Module);

  const tdnn = initSherpaOnnxOfflineTdnnModelConfig(config.tdnn, Module);

  const senseVoice =
      initSherpaOnnxOfflineSenseVoiceModelConfig(config.senseVoice, Module);

  const moonshine =
      initSherpaOnnxOfflineMoonshineModelConfig(config.moonshine, Module);

  const fireRedAsr =
      initSherpaOnnxOfflineFireRedAsrModelConfig(config.fireRedAsr, Module);

  const dolphin =
      initSherpaOnnxOfflineDolphinModelConfig(config.dolphin, Module);

  const zipformerCtc =
      initSherpaOnnxOfflineZipformerCtcModelConfig(config.zipformerCtc, Module);

  const canary = initSherpaOnnxOfflineCanaryModelConfig(config.canary, Module);

  const wenetCtc =
      initSherpaOnnxOfflineWenetCtcModelConfig(config.wenetCtc, Module);

  const omnilingual = initSherpaOnnxOfflineOmnilingualAsrCtcModelConfig(
      config.omnilingual, Module);

  const medasr =
      initSherpaOnnxOfflineMedAsrCtcModelConfig(config.medasr, Module);

  const funasrNano =
      initSherpaOnnxOfflineFunAsrNanoModelConfig(config.funasrNano, Module);

  const fireRedAsrCtc = initSherpaOnnxOfflineFireRedAsrCtcModelConfig(
      config.fireRedAsrCtc, Module);

  const qwen3Asr =
      initSherpaOnnxOfflineQwen3AsrModelConfig(config.qwen3Asr, Module);

  const cohereTranscribe = initSherpaOnnxOfflineCohereTranscribeModelConfig(
      config.cohereTranscribe, Module);

  const len = transducer.len + paraformer.len + nemoCtc.len + whisper.len +
      tdnn.len + 8 * 4 + senseVoice.len + moonshine.len + fireRedAsr.len +
      dolphin.len + zipformerCtc.len + canary.len + wenetCtc.len +
      omnilingual.len + medasr.len + funasrNano.len + fireRedAsrCtc.len +
      qwen3Asr.len + cohereTranscribe.len;

  const ptr = Module._malloc(len);

  let offset = 0;
  Module._CopyHeap(transducer.ptr, transducer.len, ptr + offset);
  offset += transducer.len;

  Module._CopyHeap(paraformer.ptr, paraformer.len, ptr + offset);
  offset += paraformer.len;

  Module._CopyHeap(nemoCtc.ptr, nemoCtc.len, ptr + offset);
  offset += nemoCtc.len;

  Module._CopyHeap(whisper.ptr, whisper.len, ptr + offset);
  offset += whisper.len;

  Module._CopyHeap(tdnn.ptr, tdnn.len, ptr + offset);
  offset += tdnn.len;

  const tokensLen = Module.lengthBytesUTF8(config.tokens || '') + 1;
  const providerLen = Module.lengthBytesUTF8(config.provider || 'cpu') + 1;
  const modelTypeLen = Module.lengthBytesUTF8(config.modelType || '') + 1;
  const modelingUnitLen = Module.lengthBytesUTF8(config.modelingUnit || '') + 1;
  const bpeVocabLen = Module.lengthBytesUTF8(config.bpeVocab || '') + 1;
  const teleSpeechCtcLen =
      Module.lengthBytesUTF8(config.teleSpeechCtc || '') + 1;

  const bufferLen = tokensLen + providerLen + modelTypeLen + modelingUnitLen +
      bpeVocabLen + teleSpeechCtcLen;

  const buffer = Module._malloc(bufferLen);

  offset = 0;
  Module.stringToUTF8(config.tokens, buffer, tokensLen);
  offset += tokensLen;

  Module.stringToUTF8(config.provider || 'cpu', buffer + offset, providerLen);
  offset += providerLen;

  Module.stringToUTF8(config.modelType || '', buffer + offset, modelTypeLen);
  offset += modelTypeLen;

  Module.stringToUTF8(
      config.modelingUnit || '', buffer + offset, modelingUnitLen);
  offset += modelingUnitLen;

  Module.stringToUTF8(config.bpeVocab || '', buffer + offset, bpeVocabLen);
  offset += bpeVocabLen;

  Module.stringToUTF8(
      config.teleSpeechCtc || '', buffer + offset, teleSpeechCtcLen);
  offset += teleSpeechCtcLen;

  offset =
      transducer.len + paraformer.len + nemoCtc.len + whisper.len + tdnn.len;
  Module.setValue(ptr + offset, buffer, 'i8*');  // tokens
  offset += 4;

  Module.setValue(ptr + offset, config.numThreads || 1, 'i32');
  offset += 4;

  Module.setValue(ptr + offset, config.debug ?? 1, 'i32');
  offset += 4;

  Module.setValue(ptr + offset, buffer + tokensLen, 'i8*');  // provider
  offset += 4;

  Module.setValue(
      ptr + offset, buffer + tokensLen + providerLen, 'i8*');  // modelType
  offset += 4;

  Module.setValue(
      ptr + offset, buffer + tokensLen + providerLen + modelTypeLen,
      'i8*');  // modelingUnit
  offset += 4;

  Module.setValue(
      ptr + offset,
      buffer + tokensLen + providerLen + modelTypeLen + modelingUnitLen,
      'i8*');  // bpeVocab
  offset += 4;

  Module.setValue(
      ptr + offset,
      buffer + tokensLen + providerLen + modelTypeLen + modelingUnitLen +
          bpeVocabLen,
      'i8*');  // teleSpeechCtc
  offset += 4;

  Module._CopyHeap(senseVoice.ptr, senseVoice.len, ptr + offset);
  offset += senseVoice.len;

  Module._CopyHeap(moonshine.ptr, moonshine.len, ptr + offset);
  offset += moonshine.len;

  Module._CopyHeap(fireRedAsr.ptr, fireRedAsr.len, ptr + offset);
  offset += fireRedAsr.len;

  Module._CopyHeap(dolphin.ptr, dolphin.len, ptr + offset);
  offset += dolphin.len;

  Module._CopyHeap(zipformerCtc.ptr, zipformerCtc.len, ptr + offset);
  offset += zipformerCtc.len;

  Module._CopyHeap(canary.ptr, canary.len, ptr + offset);
  offset += canary.len;

  Module._CopyHeap(wenetCtc.ptr, wenetCtc.len, ptr + offset);
  offset += wenetCtc.len;

  Module._CopyHeap(omnilingual.ptr, omnilingual.len, ptr + offset);
  offset += omnilingual.len;

  Module._CopyHeap(medasr.ptr, medasr.len, ptr + offset);
  offset += medasr.len;

  Module._CopyHeap(funasrNano.ptr, funasrNano.len, ptr + offset);
  offset += funasrNano.len;

  Module._CopyHeap(fireRedAsrCtc.ptr, fireRedAsrCtc.len, ptr + offset);
  offset += fireRedAsrCtc.len;

  Module._CopyHeap(qwen3Asr.ptr, qwen3Asr.len, ptr + offset);
  offset += qwen3Asr.len;

  Module._CopyHeap(cohereTranscribe.ptr, cohereTranscribe.len, ptr + offset);
  offset += cohereTranscribe.len;

  return {
    buffer: buffer,
    ptr: ptr,
    len: len,
    transducer: transducer,
    paraformer: paraformer,
    nemoCtc: nemoCtc,
    whisper: whisper,
    tdnn: tdnn,
    senseVoice: senseVoice,
    moonshine: moonshine,
    fireRedAsr: fireRedAsr,
    dolphin: dolphin,
    zipformerCtc: zipformerCtc,
    canary: canary,
    wenetCtc: wenetCtc,
    omnilingual: omnilingual,
    medasr: medasr,
    funasrNano: funasrNano,
    fireRedAsrCtc: fireRedAsrCtc,
    qwen3Asr: qwen3Asr,
    cohereTranscribe: cohereTranscribe
  };
}

function initSherpaOnnxOfflineRecognizerConfig(config, Module) {
  if (!('featConfig' in config)) {
    config.featConfig = {
      sampleRate: 16000,
      featureDim: 80,
    };
  }

  if (!('lmConfig' in config)) {
    config.lmConfig = {
      model: '',
      scale: 1.0,
    };
  }

  if (!('hr' in config)) {
    config.hr = {
      lexicon: '',
      ruleFsts: '',
    };
  }

  const feat = initSherpaOnnxFeatureConfig(config.featConfig, Module);
  const model = initSherpaOnnxOfflineModelConfig(config.modelConfig, Module);
  const lm = initSherpaOnnxOfflineLMConfig(config.lmConfig, Module);
  const hr = initSherpaOnnxHomophoneReplacerConfig(config.hr, Module);

  const len = feat.len + model.len + lm.len + 7 * 4 + hr.len;
  const ptr = Module._malloc(len);

  let offset = 0;
  Module._CopyHeap(feat.ptr, feat.len, ptr + offset);
  offset += feat.len;

  Module._CopyHeap(model.ptr, model.len, ptr + offset);
  offset += model.len;

  Module._CopyHeap(lm.ptr, lm.len, ptr + offset);
  offset += lm.len;

  const decodingMethodLen =
      Module.lengthBytesUTF8(config.decodingMethod || 'greedy_search') + 1;
  const hotwordsFileLen = Module.lengthBytesUTF8(config.hotwordsFile || '') + 1;
  const ruleFstsLen = Module.lengthBytesUTF8(config.ruleFsts || '') + 1;
  const ruleFarsLen = Module.lengthBytesUTF8(config.ruleFars || '') + 1;
  const bufferLen =
      decodingMethodLen + hotwordsFileLen + ruleFstsLen + ruleFarsLen;
  const buffer = Module._malloc(bufferLen);

  offset = 0;
  Module.stringToUTF8(
      config.decodingMethod || 'greedy_search', buffer, decodingMethodLen);
  offset += decodingMethodLen;

  Module.stringToUTF8(
      config.hotwordsFile || '', buffer + offset, hotwordsFileLen);
  offset += hotwordsFileLen;

  Module.stringToUTF8(config.ruleFsts || '', buffer + offset, ruleFstsLen);
  offset += ruleFstsLen;

  Module.stringToUTF8(config.ruleFars || '', buffer + offset, ruleFarsLen);
  offset += ruleFarsLen;

  offset = feat.len + model.len + lm.len;

  Module.setValue(ptr + offset, buffer, 'i8*');  // decoding method
  offset += 4;

  Module.setValue(ptr + offset, config.maxActivePaths || 4, 'i32');
  offset += 4;

  Module.setValue(ptr + offset, buffer + decodingMethodLen, 'i8*');
  offset += 4;

  Module.setValue(ptr + offset, config.hotwordsScore || 1.5, 'float');
  offset += 4;

  Module.setValue(
      ptr + offset, buffer + decodingMethodLen + hotwordsFileLen, 'i8*');
  offset += 4;

  Module.setValue(
      ptr + offset, buffer + decodingMethodLen + hotwordsFileLen + ruleFstsLen,
      'i8*');
  offset += 4;

  Module.setValue(ptr + offset, config.blankPenalty || 0, 'float');
  offset += 4;

  Module._CopyHeap(hr.ptr, hr.len, ptr + offset);
  offset += hr.len;

  return {
    buffer: buffer,
    ptr: ptr,
    len: len,
    feat: feat,
    model: model,
    lm: lm,
    hr: hr,
  };
}

class OfflineStream {
  constructor(handle, Module) {
    this.handle = handle;
    this.Module = Module;
  }

  free() {
    if (this.handle) {
      this.Module._SherpaOnnxDestroyOfflineStream(this.handle);
      this.handle = null;
    }
  }

  /**
   * @param sampleRate {Number}
   * @param samples {Float32Array} Containing samples in the range [-1, 1]
   */
  acceptWaveform(sampleRate, samples) {
    const pointer =
        this.Module._malloc(samples.length * samples.BYTES_PER_ELEMENT);
    this.Module.HEAPF32.set(samples, pointer / samples.BYTES_PER_ELEMENT);
    this.Module._SherpaOnnxAcceptWaveformOffline(
        this.handle, sampleRate, pointer, samples.length);
    this.Module._free(pointer);
  }

  /**
   * @param key {String} The option name
   * @param value {String} The option value
   */
  setOption(key, value) {
    const keyLen = this.Module.lengthBytesUTF8(key) + 1;
    const valueLen = this.Module.lengthBytesUTF8(value) + 1;
    const pKey = this.Module._malloc(keyLen);
    const pValue = this.Module._malloc(valueLen);
    this.Module.stringToUTF8(key, pKey, keyLen);
    this.Module.stringToUTF8(value, pValue, valueLen);
    this.Module._SherpaOnnxOfflineStreamSetOption(this.handle, pKey, pValue);
    this.Module._free(pKey);
    this.Module._free(pValue);
  }

  /**
   * @param key {String} The option name
   * @returns {String} The option value, or empty string if not set
   */
  getOption(key) {
    const keyLen = this.Module.lengthBytesUTF8(key) + 1;
    const pKey = this.Module._malloc(keyLen);
    this.Module.stringToUTF8(key, pKey, keyLen);
    const pValue =
        this.Module._SherpaOnnxOfflineStreamGetOption(this.handle, pKey);
    const value = this.Module.UTF8ToString(pValue);
    this.Module._free(pKey);
    return value;
  }
};

class OfflineRecognizer {
  constructor(configObj, Module) {
    this.config = configObj;
    const config = initSherpaOnnxOfflineRecognizerConfig(configObj, Module);
    const handle = Module._SherpaOnnxCreateOfflineRecognizer(config.ptr);
    freeConfig(config, Module);

    this.handle = handle;
    this.Module = Module;
  }

  setConfig(configObj) {
    const config =
        initSherpaOnnxOfflineRecognizerConfig(configObj, this.Module);
    this.Module._SherpaOnnxOfflineRecognizerSetConfig(this.handle, config.ptr);
    freeConfig(config, this.Module);
  }

  free() {
    this.Module._SherpaOnnxDestroyOfflineRecognizer(this.handle);
    this.handle = 0
  }

  createStream() {
    const handle = this.Module._SherpaOnnxCreateOfflineStream(this.handle);
    return new OfflineStream(handle, this.Module);
  }

  decode(stream) {
    this.Module._SherpaOnnxDecodeOfflineStream(this.handle, stream.handle);
  }

  getResult(stream) {
    const r =
        this.Module._SherpaOnnxGetOfflineStreamResultAsJson(stream.handle);
    const jsonStr = this.Module.UTF8ToString(r);
    const ans = JSON.parse(jsonStr);
    this.Module._SherpaOnnxDestroyOfflineStreamResultJson(r);

    return ans;
  }
};

class OnlineStream {
  constructor(handle, Module) {
    this.handle = handle;
    this.pointer = null;  // buffer
    this.n = 0;           // buffer size
    this.Module = Module;
  }

  free() {
    if (this.handle) {
      this.Module._SherpaOnnxDestroyOnlineStream(this.handle);
      this.handle = null;
      this.Module._free(this.pointer);
      this.pointer = null;
      this.n = 0;
    }
  }

  /**
   * @param sampleRate {Number}
   * @param samples {Float32Array} Containing samples in the range [-1, 1]
   */
  acceptWaveform(sampleRate, samples) {
    if (this.n < samples.length) {
      this.Module._free(this.pointer);
      this.pointer =
          this.Module._malloc(samples.length * samples.BYTES_PER_ELEMENT);
      this.n = samples.length
    }

    this.Module.HEAPF32.set(samples, this.pointer / samples.BYTES_PER_ELEMENT);
    this.Module._SherpaOnnxOnlineStreamAcceptWaveform(
        this.handle, sampleRate, this.pointer, samples.length);
  }

  inputFinished() {
    this.Module._SherpaOnnxOnlineStreamInputFinished(this.handle);
  }

  /**
   * @param key {String} The option name
   * @param value {String} The option value
   */
  setOption(key, value) {
    const keyLen = this.Module.lengthBytesUTF8(key) + 1;
    const valueLen = this.Module.lengthBytesUTF8(value) + 1;
    const pKey = this.Module._malloc(keyLen);
    const pValue = this.Module._malloc(valueLen);
    this.Module.stringToUTF8(key, pKey, keyLen);
    this.Module.stringToUTF8(value, pValue, valueLen);
    this.Module._SherpaOnnxOnlineStreamSetOption(this.handle, pKey, pValue);
    this.Module._free(pKey);
    this.Module._free(pValue);
  }

  /**
   * @param key {String} The option name
   * @returns {String} The option value, or empty string if not set
   */
  getOption(key) {
    const keyLen = this.Module.lengthBytesUTF8(key) + 1;
    const pKey = this.Module._malloc(keyLen);
    this.Module.stringToUTF8(key, pKey, keyLen);
    const pValue =
        this.Module._SherpaOnnxOnlineStreamGetOption(this.handle, pKey);
    const value = this.Module.UTF8ToString(pValue);
    this.Module._free(pKey);
    return value;
  }
};

class OnlineRecognizer {
  constructor(configObj, Module) {
    this.config = configObj;
    const config = initSherpaOnnxOnlineRecognizerConfig(configObj, Module)
    const handle = Module._SherpaOnnxCreateOnlineRecognizer(config.ptr);

    freeConfig(config, Module);

    this.handle = handle;
    this.Module = Module;
  }

  free() {
    this.Module._SherpaOnnxDestroyOnlineRecognizer(this.handle);
    this.handle = 0
  }

  createStream() {
    const handle = this.Module._SherpaOnnxCreateOnlineStream(this.handle);
    return new OnlineStream(handle, this.Module);
  }

  isReady(stream) {
    return this.Module._SherpaOnnxIsOnlineStreamReady(
               this.handle, stream.handle) == 1;
  }

  decode(stream) {
    this.Module._SherpaOnnxDecodeOnlineStream(this.handle, stream.handle);
  }

  isEndpoint(stream) {
    return this.Module._SherpaOnnxOnlineStreamIsEndpoint(
               this.handle, stream.handle) == 1;
  }

  reset(stream) {
    this.Module._SherpaOnnxOnlineStreamReset(this.handle, stream.handle);
  }

  getResult(stream) {
    const r = this.Module._SherpaOnnxGetOnlineStreamResultAsJson(
        this.handle, stream.handle);
    const jsonStr = this.Module.UTF8ToString(r);
    const ans = JSON.parse(jsonStr);
    this.Module._SherpaOnnxDestroyOnlineStreamResultJson(r);

    return ans;
  }
}

self.VaniAsrGlue = { OfflineRecognizer, createOnlineRecognizer };
})();

(function(){
function freeConfig(config, Module) {
  if ('buffer' in config) {
    Module._free(config.buffer);
  }

  if ('sileroVad' in config) {
    freeConfig(config.sileroVad, Module)
  }

  if ('tenVad' in config) {
    freeConfig(config.tenVad, Module)
  }


  Module._free(config.ptr);
}

// The user should free the returned pointers
function initSherpaOnnxSileroVadModelConfig(config, Module) {
  const modelLen = Module.lengthBytesUTF8(config.model || '') + 1;

  const n = modelLen;

  const buffer = Module._malloc(n);

  const len = 6 * 4;
  const ptr = Module._malloc(len);

  Module.stringToUTF8(config.model || '', buffer, modelLen);

  let offset = 0;
  Module.setValue(ptr, buffer, 'i8*');
  offset += 4;

  Module.setValue(ptr + offset, config.threshold || 0.5, 'float');
  offset += 4;

  Module.setValue(ptr + offset, config.minSilenceDuration || 0.5, 'float');
  offset += 4;

  Module.setValue(ptr + offset, config.minSpeechDuration || 0.25, 'float');
  offset += 4;

  Module.setValue(ptr + offset, config.windowSize || 512, 'i32');
  offset += 4;

  Module.setValue(ptr + offset, config.maxSpeechDuration || 20, 'float');
  offset += 4;

  return {
    buffer: buffer,
    ptr: ptr,
    len: len,
  };
}

function initSherpaOnnxTenVadModelConfig(config, Module) {
  const modelLen = Module.lengthBytesUTF8(config.model || '') + 1;

  const n = modelLen;

  const buffer = Module._malloc(n);

  const len = 6 * 4;
  const ptr = Module._malloc(len);

  Module.stringToUTF8(config.model || '', buffer, modelLen);

  let offset = 0;
  Module.setValue(ptr, buffer, 'i8*');
  offset += 4;

  Module.setValue(ptr + offset, config.threshold || 0.5, 'float');
  offset += 4;

  Module.setValue(ptr + offset, config.minSilenceDuration || 0.5, 'float');
  offset += 4;

  Module.setValue(ptr + offset, config.minSpeechDuration || 0.25, 'float');
  offset += 4;

  Module.setValue(ptr + offset, config.windowSize || 256, 'i32');
  offset += 4;

  Module.setValue(ptr + offset, config.maxSpeechDuration || 20, 'float');
  offset += 4;

  return {
    buffer: buffer,
    ptr: ptr,
    len: len,
  };
}

function initSherpaOnnxVadModelConfig(config, Module) {
  if (!('sileroVad' in config)) {
    config.sileroVad = {
      model: '',
      threshold: 0.50,
      minSilenceDuration: 0.50,
      minSpeechDuration: 0.25,
      windowSize: 512,
      maxSpeechDuration: 20,
    };
  }

  if (!('tenVad' in config)) {
    config.tenVad = {
      model: '',
      threshold: 0.50,
      minSilenceDuration: 0.50,
      minSpeechDuration: 0.25,
      windowSize: 256,
      maxSpeechDuration: 20,
    };
  }

  const sileroVad =
      initSherpaOnnxSileroVadModelConfig(config.sileroVad, Module);

  const tenVad = initSherpaOnnxTenVadModelConfig(config.tenVad, Module);

  const len = sileroVad.len + 4 * 4 + tenVad.len;
  const ptr = Module._malloc(len);

  const providerLen = Module.lengthBytesUTF8(config.provider || 'cpu') + 1;
  const buffer = Module._malloc(providerLen);
  Module.stringToUTF8(config.provider || 'cpu', buffer, providerLen);

  let offset = 0;
  Module._CopyHeap(sileroVad.ptr, sileroVad.len, ptr + offset);
  offset += sileroVad.len;

  Module.setValue(ptr + offset, config.sampleRate || 16000, 'i32');
  offset += 4;

  Module.setValue(ptr + offset, config.numThreads || 1, 'i32');
  offset += 4;

  Module.setValue(ptr + offset, buffer, 'i8*');  // provider
  offset += 4;

  Module.setValue(ptr + offset, config.debug || 0, 'i32');
  offset += 4;

  Module._CopyHeap(tenVad.ptr, tenVad.len, ptr + offset);
  offset += tenVad.len;

  return {
    buffer: buffer,
    ptr: ptr,
    len: len,
    sileroVad: sileroVad,
    tenVad: tenVad
  };
}

function createVad(Module, myConfig) {
  const sileroVad = {
    model: './silero_vad.onnx',
    threshold: 0.50,
    minSilenceDuration: 0.50,
    minSpeechDuration: 0.25,
    maxSpeechDuration: 20,
    windowSize: 512,
  };

  const tenVad = {
    model: '',
    threshold: 0.50,
    minSilenceDuration: 0.50,
    minSpeechDuration: 0.25,
    maxSpeechDuration: 20,
    windowSize: 256,
  };

  let config = {
    sileroVad: sileroVad,
    tenVad: tenVad,
    sampleRate: 16000,
    numThreads: 1,
    provider: 'cpu',
    debug: 1,
    bufferSizeInSeconds: 30,
  };

  if (myConfig) {
    config = myConfig;
  }

  return new Vad(config, Module);
}


class CircularBuffer {
  constructor(capacity, Module) {
    this.handle = Module._SherpaOnnxCreateCircularBuffer(capacity);
    this.Module = Module;
  }

  free() {
    this.Module._SherpaOnnxDestroyCircularBuffer(this.handle);
    this.handle = 0
  }

  /**
   * @param samples {Float32Array}
   */
  push(samples) {
    const pointer =
        this.Module._malloc(samples.length * samples.BYTES_PER_ELEMENT);
    this.Module.HEAPF32.set(samples, pointer / samples.BYTES_PER_ELEMENT);
    this.Module._SherpaOnnxCircularBufferPush(
        this.handle, pointer, samples.length);
    this.Module._free(pointer);
  }

  get(startIndex, n) {
    const p =
        this.Module._SherpaOnnxCircularBufferGet(this.handle, startIndex, n);

    const samplesPtr = p / 4;
    const samples = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      samples[i] = this.Module.HEAPF32[samplesPtr + i];
    }

    this.Module._SherpaOnnxCircularBufferFree(p);

    return samples;
  }

  pop(n) {
    this.Module._SherpaOnnxCircularBufferPop(this.handle, n);
  }

  size() {
    return this.Module._SherpaOnnxCircularBufferSize(this.handle);
  }

  head() {
    return this.Module._SherpaOnnxCircularBufferHead(this.handle);
  }

  reset() {
    this.Module._SherpaOnnxCircularBufferReset(this.handle);
  }
}

class Vad {
  constructor(configObj, Module) {
    this.config = configObj;
    const config = initSherpaOnnxVadModelConfig(configObj, Module);
    const handle = Module._SherpaOnnxCreateVoiceActivityDetector(
        config.ptr, configObj.bufferSizeInSeconds || 30);
    freeConfig(config, Module);

    this.handle = handle;
    this.Module = Module;
  }

  free() {
    this.Module._SherpaOnnxDestroyVoiceActivityDetector(this.handle);
    this.handle = 0
  }

  // samples is a float32 array
  acceptWaveform(samples) {
    const pointer =
        this.Module._malloc(samples.length * samples.BYTES_PER_ELEMENT);
    this.Module.HEAPF32.set(samples, pointer / samples.BYTES_PER_ELEMENT);
    this.Module._SherpaOnnxVoiceActivityDetectorAcceptWaveform(
        this.handle, pointer, samples.length);
    this.Module._free(pointer);
  }

  isEmpty() {
    return this.Module._SherpaOnnxVoiceActivityDetectorEmpty(this.handle) == 1;
  }

  isDetected() {
    return this.Module._SherpaOnnxVoiceActivityDetectorDetected(this.handle) ==
        1;
  }

  pop() {
    this.Module._SherpaOnnxVoiceActivityDetectorPop(this.handle);
  }

  clear() {
    this.Module._SherpaOnnxVoiceActivityDetectorClear(this.handle);
  }

  /*
{
  samples: a 1-d float32 array,
  start: an int32
}
   */
  front() {
    const h = this.Module._SherpaOnnxVoiceActivityDetectorFront(this.handle);

    const start = this.Module.HEAP32[h / 4];
    const samplesPtr = this.Module.HEAP32[h / 4 + 1] / 4;
    const numSamples = this.Module.HEAP32[h / 4 + 2];

    const samples = new Float32Array(numSamples);
    for (let i = 0; i < numSamples; i++) {
      samples[i] = this.Module.HEAPF32[samplesPtr + i];
    }

    this.Module._SherpaOnnxDestroySpeechSegment(h);
    return {samples: samples, start: start};
  }

  reset() {
    this.Module._SherpaOnnxVoiceActivityDetectorReset(this.handle);
  }

  flush() {
    this.Module._SherpaOnnxVoiceActivityDetectorFlush(this.handle);
  }
};

self.VaniVadGlue = { createVad, CircularBuffer };
})();

(function(){
function freeConfig(config, Module) {
  if ('buffer' in config) {
    Module._free(config.buffer);
  }

  if ('config' in config) {
    freeConfig(config.config, Module)
  }

  if ('gtcrn' in config) {
    freeConfig(config.gtcrn, Module)
  }

  if ('dpdfnet' in config) {
    freeConfig(config.dpdfnet, Module)
  }

  Module._free(config.ptr);
}

function initSherpaOnnxOfflineSpeechDenoiserGtcrnModelConfig(config, Module) {
  if (!('model' in config)) {
    config.model = '';
  }

  const modelLen = Module.lengthBytesUTF8(config.model) + 1;

  const n = modelLen;

  const buffer = Module._malloc(n);

  const len = 1 * 4;
  const ptr = Module._malloc(len);

  let offset = 0;
  Module.stringToUTF8(config.model, buffer + offset, modelLen);
  offset += modelLen;

  offset = 0;
  Module.setValue(ptr, buffer + offset, 'i8*');
  offset += modelLen;

  return {
    buffer: buffer,
    ptr: ptr,
    len: len,
  };
}

function initSherpaOnnxOfflineSpeechDenoiserDpdfNetModelConfig(config, Module) {
  if (!('model' in config)) {
    config.model = '';
  }

  const modelLen = Module.lengthBytesUTF8(config.model) + 1;
  const n = modelLen;
  const buffer = Module._malloc(n);
  const len = 2 * 4;
  const ptr = Module._malloc(len);

  Module.stringToUTF8(config.model, buffer, modelLen);
  Module.setValue(ptr, buffer, 'i8*');
  Module.setValue(ptr + 4, config.attenuationLimitDb || 0, 'float');

  return {
    buffer: buffer,
    ptr: ptr,
    len: len,
  };
}

function initSherpaOnnxOfflineSpeechDenoiserModelConfig(config, Module) {
  if (!('gtcrn' in config)) {
    config.gtcrn = {model: ''};
  }

  if (!('dpdfnet' in config)) {
    config.dpdfnet = {model: ''};
  }

  const gtcrn =
      initSherpaOnnxOfflineSpeechDenoiserGtcrnModelConfig(config.gtcrn, Module);
  const dpdfnet =
      initSherpaOnnxOfflineSpeechDenoiserDpdfNetModelConfig(
          config.dpdfnet, Module);

  const len = gtcrn.len + 3 * 4 + dpdfnet.len;
  const ptr = Module._malloc(len);

  let offset = 0;
  Module._CopyHeap(gtcrn.ptr, gtcrn.len, ptr + offset);
  offset += gtcrn.len;

  Module.setValue(ptr + offset, config.numThreads || 1, 'i32');
  offset += 4;

  Module.setValue(ptr + offset, config.debug || 0, 'i32');
  offset += 4;

  const providerLen = Module.lengthBytesUTF8(config.provider || 'cpu') + 1;
  const buffer = Module._malloc(providerLen);
  Module.stringToUTF8(config.provider || 'cpu', buffer, providerLen);
  Module.setValue(ptr + offset, buffer, 'i8*');
  offset += 4;

  Module._CopyHeap(dpdfnet.ptr, dpdfnet.len, ptr + offset);
  offset += dpdfnet.len;

  return {
    buffer: buffer,
    ptr: ptr,
    len: len,
    gtcrn: gtcrn,
    dpdfnet: dpdfnet,
  };
}

function initSherpaOnnxOfflineSpeechDenoiserConfig(config, Module) {
  if (!('model' in config)) {
    config.model = {
      gtcrn: {model: ''},
      dpdfnet: {model: ''},
      provider: 'cpu',
      debug: 1,
      numThreads: 1,
    };
  }

  const modelConfig =
      initSherpaOnnxOfflineSpeechDenoiserModelConfig(config.model, Module);
  const len = modelConfig.len;
  const ptr = Module._malloc(len);

  let offset = 0;
  Module._CopyHeap(modelConfig.ptr, modelConfig.len, ptr + offset);
  offset += modelConfig.len;

  return {
    ptr: ptr,
    len: len,
    config: modelConfig,
  };
}

function initSherpaOnnxOnlineSpeechDenoiserConfig(config, Module) {
  if (!('model' in config)) {
    config.model = {
      gtcrn: {model: ''},
      dpdfnet: {model: ''},
      provider: 'cpu',
      debug: 1,
      numThreads: 1,
    };
  }

  const modelConfig =
      initSherpaOnnxOfflineSpeechDenoiserModelConfig(config.model, Module);
  const len = modelConfig.len;
  const ptr = Module._malloc(len);
  Module._CopyHeap(modelConfig.ptr, modelConfig.len, ptr);

  return {
    ptr: ptr,
    len: len,
    config: modelConfig,
  };
}

function copyDenoisedAudio(handle, Module) {
  const numSamples = Module.HEAP32[handle / 4 + 1];
  const denoisedSampleRate = Module.HEAP32[handle / 4 + 2];
  const samplesPtr = Module.HEAP32[handle / 4] / 4;
  const denoisedSamples = new Float32Array(numSamples);
  for (let i = 0; i < numSamples; i++) {
    denoisedSamples[i] = Module.HEAPF32[samplesPtr + i];
  }

  Module._SherpaOnnxDestroyDenoisedAudio(handle);
  return {samples: denoisedSamples, sampleRate: denoisedSampleRate};
}

class SpeechDenoiserBase {
  constructor(Module) {
    this.Module = Module;
  }

  save(filename, audio) {
    const samples = audio.samples;
    const sampleRate = audio.sampleRate;
    const ptr = this.Module._malloc(samples.length * 4);
    for (let i = 0; i < samples.length; i++) {
      this.Module.HEAPF32[ptr / 4 + i] = samples[i];
    }

    const filenameLen = this.Module.lengthBytesUTF8(filename) + 1;
    const buffer = this.Module._malloc(filenameLen);
    this.Module.stringToUTF8(filename, buffer, filenameLen);
    this.Module._SherpaOnnxWriteWave(ptr, samples.length, sampleRate, buffer);
    this.Module._free(buffer);
    this.Module._free(ptr);
  }
}

class OfflineSpeechDenoiser extends SpeechDenoiserBase {
  constructor(configObj, Module) {
    super(Module);
    const config = initSherpaOnnxOfflineSpeechDenoiserConfig(configObj, Module);
    const handle = Module._SherpaOnnxCreateOfflineSpeechDenoiser(config.ptr);

    freeConfig(config, Module);

    this.handle = handle;
    this.sampleRate =
        Module._SherpaOnnxOfflineSpeechDenoiserGetSampleRate(this.handle);
  }

  free() {
    this.Module._SherpaOnnxDestroyOfflineSpeechDenoiser(this.handle);
    this.handle = 0;
  }

  run(samples, sampleRate) {
    const pointer =
        this.Module._malloc(samples.length * samples.BYTES_PER_ELEMENT);
    this.Module.HEAPF32.set(samples, pointer / samples.BYTES_PER_ELEMENT);
    const h = this.Module._SherpaOnnxOfflineSpeechDenoiserRun(
        this.handle, pointer, samples.length, sampleRate);
    this.Module._free(pointer);

    return copyDenoisedAudio(h, this.Module);
  }
}

class OnlineSpeechDenoiser extends SpeechDenoiserBase {
  constructor(configObj, Module) {
    super(Module);
    const config = initSherpaOnnxOnlineSpeechDenoiserConfig(configObj, Module);
    const handle = Module._SherpaOnnxCreateOnlineSpeechDenoiser(config.ptr);

    freeConfig(config, Module);

    this.handle = handle;
    this.sampleRate =
        Module._SherpaOnnxOnlineSpeechDenoiserGetSampleRate(this.handle);
    this.frameShiftInSamples =
        Module._SherpaOnnxOnlineSpeechDenoiserGetFrameShiftInSamples(
            this.handle);
  }

  free() {
    this.Module._SherpaOnnxDestroyOnlineSpeechDenoiser(this.handle);
    this.handle = 0;
  }

  run(samples, sampleRate) {
    const pointer =
        this.Module._malloc(samples.length * samples.BYTES_PER_ELEMENT);
    this.Module.HEAPF32.set(samples, pointer / samples.BYTES_PER_ELEMENT);
    const h = this.Module._SherpaOnnxOnlineSpeechDenoiserRun(
        this.handle, pointer, samples.length, sampleRate);
    this.Module._free(pointer);

    return copyDenoisedAudio(h, this.Module);
  }

  flush() {
    const h = this.Module._SherpaOnnxOnlineSpeechDenoiserFlush(this.handle);
    return copyDenoisedAudio(h, this.Module);
  }

  reset() {
    this.Module._SherpaOnnxOnlineSpeechDenoiserReset(this.handle);
  }
}

function createOfflineSpeechDenoiser(Module, myConfig) {
  let config = {
    model: {
      gtcrn: {model: './gtcrn.onnx'},
      debug: 0,
    },
  };

  if (myConfig) {
    config = myConfig;
  }

  return new OfflineSpeechDenoiser(config, Module);
}

function createOnlineSpeechDenoiser(Module, myConfig) {
  let config = {
    model: {
      gtcrn: {model: './gtcrn.onnx'},
      debug: 0,
    },
  };

  if (myConfig) {
    config = myConfig;
  }

  return new OnlineSpeechDenoiser(config, Module);
}

self.VaniSeGlue = { createOfflineSpeechDenoiser, createOnlineSpeechDenoiser };
})();

/* Vani engine worker (bundled build): VAD + ASR (sherpa-onnx wasm) + GTCRN
   denoise, all on-device. This file is concatenated by pack-file.mjs behind
   the three emscripten mains (wrapped as __vani_run_{asr,vad,se}) and the
   three glue IIFEs. The worker runs where importScripts, fetch, eval and
   storage are all blocked, so every byte arrives via the 'init' message and
   is served through a fetch shim keyed by URL suffix. */
'use strict';

const __BYTES = {};
const __IS_WORKER = typeof DedicatedWorkerGlobalScope !== 'undefined' && self instanceof DedicatedWorkerGlobalScope;
const __chan = __IS_WORKER ? null : new EventTarget();
if (!__IS_WORKER) self.__VANI_ENGINE_CHAN = __chan;
const __origFetch = self.fetch ? self.fetch.bind(self) : null;
self.fetch = (url, opts) => {
  const s = String(url);
  for (const k in __BYTES) {
    if (s.endsWith(k)) {
      const type = k.endsWith('.wasm') ? 'application/wasm' : 'application/octet-stream';
      return Promise.resolve(new Response(__BYTES[k].slice(0), { headers: { 'content-type': type } }));
    }
  }
  if (__origFetch) return __origFetch(url, opts);
  return Promise.reject(new Error('vani: no asset for ' + s));
};

/* Models. tiny ships with the app (same-origin assets). base (141MB) exceeds
   static-host file limits, so it downloads once from Hugging Face and caches
   in IndexedDB; after that first download everything is local again. */
const MODELS = {
  tiny: { assetPrefix: 'model/tiny/', baseUrl: null },
  base: { assetPrefix: 'model/base/', baseUrl: 'https://huggingface.co/csukuangfj2/sherpa-onnx-moonshine-base-en-quantized-2026-02-27/resolve/main/' },
};
const MODEL_FILES = { 'encoder.ort': 'encoder_model.ort', 'decoder.ort': 'decoder_model_merged.ort', 'tokens.txt': 'tokens.txt' };

let __idb = null, __idbFail = false, __storageDegradedPosted = false;
/* post() is declared later in this file (function declaration, hoisted). */
function noteStorageDegraded(why, err) {
  if (__storageDegradedPosted) return;
  __storageDegradedPosted = true;
  const detail = why + (err ? ': ' + ((err && err.message) || err) : '');
  try {
    post('storage-degraded', { message: detail });
  } catch (e) {
    // engine channel not up yet: log it and let the next degradation retry the post
    __storageDegradedPosted = false;
    if (typeof console !== 'undefined' && console.warn) console.warn('[vani] storage degraded before engine channel was ready: ' + detail);
  }
}
function idbOpen() {
  if (__idbFail) return Promise.resolve(null);
  if (__idb) return Promise.resolve(__idb);
  return new Promise((res) => {
    try {
      const r = indexedDB.open('vani-models', 2);
      r.onupgradeneeded = () => {
        const db = r.result;
        if (!db.objectStoreNames.contains('files')) db.createObjectStore('files');
      };
      r.onsuccess = () => { __idb = r.result; res(__idb); };
      r.onerror = () => { __idbFail = true; noteStorageDegraded('model cache unavailable', r.error); res(null); };
    } catch (e) { __idbFail = true; noteStorageDegraded('model cache unavailable', e); res(null); }
  });
}
async function idbGet(key) {
  const d = await idbOpen();
  if (!d) return null;
  return new Promise((res) => {
    try {
      const rq = d.transaction('files').objectStore('files').get(key);
      rq.onsuccess = () => res(rq.result || null);
      rq.onerror = () => { noteStorageDegraded('model cache read failed', rq.error); res(null); };
    } catch (e) { noteStorageDegraded('model cache read failed', e); res(null); }
  });
}
async function idbPut(key, buf) {
  const d = await idbOpen();
  if (!d) return;
  return new Promise((res) => {
    try {
      const rq = d.transaction('files', 'readwrite').objectStore('files').put(buf, key);
      rq.onsuccess = () => res();
      rq.onerror = () => { noteStorageDegraded('model cache write failed — the big model will re-download next launch', rq.error); res(); };
    } catch (e) { noteStorageDegraded('model cache write failed — the big model will re-download next launch', e); res(); }
  });
}
async function download(url, onPct, expectedBytes) {
  const resp = await __origFetch(url);
  if (!resp.ok) throw new Error('download failed (' + resp.status + ')');
  const enc = (resp.headers.get('content-encoding') || 'identity').toLowerCase();
  /* a compressed body makes content-length the wrong denominator: prefer the size we
     already know, and go indeterminate rather than show a bar that lies */
  const total = expectedBytes || (enc === 'identity' ? (+resp.headers.get('content-length') || 0) : 0);
  const reader = resp.body.getReader();
  let buf = total ? new Uint8Array(total) : null;
  const chunks = buf ? null : []; let got = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    if (buf) {
      if (got + value.length > buf.length) { const n = new Uint8Array(got + value.length); n.set(buf.subarray(0, got)); buf = n; }
      buf.set(value, got);
    } else chunks.push(value);
    got += value.length;
    onPct(total ? Math.min(got / total, 1) : null, got);
  }
  if (buf) return buf.buffer.slice(0, got);
  const out = new Uint8Array(got); let off = 0;
  for (const c of chunks) { out.set(c, off); off += c.length; }
  return out.buffer;
}
const RUNNERS = { asr: __vani_run_asr, vad: __vani_run_vad, se: __vani_run_se };
const WASM_NAME = { asr: 'sherpa-onnx-wasm-main-asr.wasm', vad: 'sherpa-onnx-wasm-main-vad.wasm', se: 'sherpa-onnx-wasm-main-speech-enhancement.wasm' };

let asrModule = null, vadModule = null, seModule = null;
let vad = null, denoiser = null;
/* Both recognizers may stay resident: the draft model decodes interactively
   while the accurate model verifies finals in the background (refine). */
const recognizers = { tiny: null, base: null };
let streamRec = null;
/* Two-model split, branch only: ?liveengine=stream routes the app's own live path
   through the online recogniser instead of re-decoding an offline model's growing
   buffer. Absent = today's behaviour. */
const LIVE_ENGINE = (() => {
  try { return new URLSearchParams((self.location && self.location.search) || '').get('liveengine') || ''; } catch (e) { return ''; }
})();
let liveOnline = null, liveStream = null;
const epNum = (k, d) => { try { const v = Number(new URLSearchParams((self.location && self.location.search) || '').get(k)); return Number.isFinite(v) && v > 0 ? v : d; } catch (e) { return d; } };
/* Model fetch, branch only. Every byte is verified against the manifest's sha256 before
   it is written anywhere, because a model asset that arrives wrong once would otherwise be
   wrong forever on that device. Failures throw and surface through the caller's error path:
   the setup panel stays up with a retry, never a silent empty app.
   ?modelbase=<url> points the fetch at another origin for testing. */
/* ?modelmanifest=<url> points the loader at another manifest, for measuring a different model
   through the same path. Absent means the shipped manifest. */
const MODEL_MANIFEST_URL = (() => {
  try { return new URLSearchParams((self.location && self.location.search) || '').get('modelmanifest') || '/models/stream-zipformer-en-20m-int8.json'; } catch (e) { return '/models/stream-zipformer-en-20m-int8.json'; }
})();
const MODEL_BASE_OVERRIDE = (() => {
  try { return new URLSearchParams((self.location && self.location.search) || '').get('modelbase') || ''; } catch (e) { return ''; }
})();
let modelManifest = null;
async function loadModelManifest() {
  if (modelManifest) return modelManifest;
  const r = await fetch(MODEL_MANIFEST_URL, {cache: 'no-store'});
  if (!r.ok) throw new Error('model manifest unavailable: HTTP ' + r.status);
  modelManifest = await r.json();
  return modelManifest;
}
function toHex(buf) {
  return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
}
async function sha256Hex(bytes) {
  const d = await crypto.subtle.digest('SHA-256', bytes);
  return toHex(d);
}
async function fetchVerifiedModelFile(manifest, file) {
  const key = 'stream/' + file.name;
  const cached = await idbGet(key).catch(() => null);
  if (cached) {
    const got = await sha256Hex(cached);
    if (got === file.sha256) return new Uint8Array(cached);
    /* a cached asset that does not verify is dropped, not used */
    await idbPut(key, new Uint8Array(0)).catch(() => {});
  }
  const base = MODEL_BASE_OVERRIDE || manifest.base_url;
  const url = base.replace(/\/?$/, '/') + file.name;
  post('model-progress', {modelId: 'stream', file: file.name, pct: 0});
  const r = await fetch(url);
  if (!r.ok) throw new Error('model file ' + file.name + ' failed: HTTP ' + r.status);
  /* Pages gzips the .onnx, so content-length is the compressed size (37.7 MB for a
     42.8 MB file) and a bar dividing decoded bytes by it stalls near 88%. The manifest's
     byte count is the real size; content-length is only a fallback when it is absent. */
  const total = file.bytes || Number(r.headers.get('content-length')) || 0;
  const reader = r.body && r.body.getReader ? r.body.getReader() : null;
  let bytes;
  if (reader) {
    const chunks = []; let got = 0, lastPct = -1;
    for (;;) {
      const {done, value} = await reader.read();
      if (done) break;
      chunks.push(value); got += value.length;
      const pct = total ? Math.min(0.999, got / total) : 0;
      if (Math.round(pct * 100) !== lastPct) { lastPct = Math.round(pct * 100); post('model-progress', {modelId: 'stream', file: file.name, pct}); }
    }
    bytes = new Uint8Array(got);
    let off = 0;
    for (const c of chunks) { bytes.set(c, off); off += c.length; }
  } else {
    bytes = new Uint8Array(await r.arrayBuffer());
  }
  if (bytes.length !== file.bytes) throw new Error('model file ' + file.name + ' is ' + bytes.length + ' bytes, expected ' + file.bytes + ' - refusing it');
  const got = await sha256Hex(bytes);
  if (got !== file.sha256) throw new Error('model file ' + file.name + ' failed its checksum (' + got.slice(0, 12) + '... expected ' + file.sha256.slice(0, 12) + '...) - refusing it');
  await idbPut(key, bytes);
  post('model-progress', {modelId: 'stream', file: file.name, pct: 1});
  return bytes;
}
async function ensureLiveOnline() {
  if (liveOnline) return liveOnline;
  if (!asrModule) asrModule = await loadWasmModule('asr');
  const dir = '/mdl-stream';
  if (!asrModule.FS.analyzePath(dir).exists) asrModule.FS.mkdir(dir);
  const manifest = await loadModelManifest();
  for (const f of manifest.files) {
    if (asrModule.FS.analyzePath(dir + '/' + f.name).exists) continue;
    const bytes = await fetchVerifiedModelFile(manifest, f);
    fsWrite(asrModule, dir + '/' + f.name, bytes);
  }
  liveOnline = self.VaniAsrGlue.createOnlineRecognizer(asrModule, {
    featConfig: { sampleRate: 16000, featureDim: 80 },
    modelConfig: {
      transducer: { encoder: dir + '/encoder.onnx', decoder: dir + '/decoder.onnx', joiner: dir + '/joiner.onnx' },
      tokens: dir + '/tokens.txt', numThreads: 1, provider: 'cpu', debug: 0,
    },
    decodingMethod: HARNESS.decoding,
    maxActivePaths: HARNESS.maxpaths,
    /* endpointing has to be asked for: without it the recogniser never closes a segment
       and the live path produces one final at stop, which is not a live transcript.
       Measurement knobs, same shape as the others: absent means shipped behaviour. A final is
       only emitted when a segment closes, so these three numbers decide how often a person
       actually sees finished text, whatever the decode costs. Measured 2026-12-13: rule1 at
       2.4 s never fires on speech whose pauses are 1.5 s, so every segment runs to the rule3 cap
       and a final arrives every ~20 s. */
    enableEndpoint: 1,
    rule1MinTrailingSilence: epNum('ep1', 2.4),
    rule2MinTrailingSilence: epNum('ep2', 1.2),
    rule3MinUtteranceLength: epNum('ep3', 20),
  });
  /* Stamp what the recogniser was actually built with: a request string is not the configuration. */
  post('decode-config', {decoding: HARNESS.decoding, maxpaths: HARNESS.maxpaths});
  return liveOnline;
}
let currentModel = null;
let useDenoise = false;
const VAD_WIN = 512;
/* ---- measurement knobs (bench branch only; no query string = shipped behaviour) ---- */
const HARNESS = (() => {
  let q; try { q = new URLSearchParams((self.location && self.location.search) || ''); } catch (e) { q = new URLSearchParams(''); }
  const num = (k, d) => { const v = parseFloat(q.get(k)); return Number.isFinite(v) ? v : d; };
  return {
    vadthr: num('vadthr', 0.5),
    /* -100 dBFS: the guard no longer rejects audio on level. Measured 2026-12-14: at -50 dBFS it
       rejected 45-55% of real speech frames, while true silence produces NOTHING from the
       recogniser even with the guard bypassed entirely, and room tone at -66.8 dBFS produces one
       or two invented words. So the guard was refusing half the input to suppress a two-word
       hallucination on a case it was not designed for. Energy cannot answer "is this speech?" -
       quiet speech and room tone occupy the same range - so the replacement must come from
       elsewhere: the decoder's no-speech signal, or the tokens-per-second of the final. */
    rmsguard: num('rmsguard', 0.00001),
    /* ?shiftagree=1 re-decodes each segment from 200 ms into it and reports word agreement. A rate
       cannot tell invented words from fast speech (measured 2026-12-18: a correct transcript at 1.8x
       speed reads 3.91 words per speech second), so the garbling test has to be self-consistency:
       speech survives a small shift, words that were never in the audio do not. */
    shiftagree: num('shiftagree', 0),
    noguard: num('noguard', 0),
    partialgrowth: num('partialgrowth', 1.0),
    /* 1 = skip a preview decode when the newest stride carries no speech energy relative to the
       window's own peak. Measurement knob until it is shown not to change any published text. */
    previewskip: num('previewskip', 0),
    /* Ceiling for ONE decode call, in seconds; 0 disables the bound (the pre-2026-12-14 behaviour).
       Measured 2026-12-14 on clip 1583: 9.25 s of the same audio decodes to 136 correct characters
       and 9.3 s returns nothing plus an uncaught C++ exception (___cxa_throw), so the recogniser has
       a hard input ceiling between 148000 and 148800 samples. The bound is 9 s, NOT the 8 s the
       live-stop fallback uses: measured 2026-12-14 on the 20-clip set, a bound of 8 s splits the
       8.05-8.53 s segments of four clips that decode fine whole and costs real words - 1559 18.8 ->
       43.8, 1549 15.0 -> 60.0, 1605 42.3 -> 57.7, 1620 45.5 -> 60.6 - while 9 s leaves every one of
       them whole and still splits 1583's 12.21 s segment (90.6 -> 12.5). Chunk as large as is safe;
       the fallback's 8 s was only ever exercised on sessions that had already failed entirely. The bound
       is 9.2 s and not 9: over all 120 clips a 9 s bound also splits clip 1626's 9.142 s segment and
       takes it from 60.6% to 87.9% - the same over-splitting cost, one notch up. 9.2 s leaves 800
       samples under the last length measured to decode (148000) and 1600 under the first measured
       to fail (148800), and the boundary was identical on seven clips, so it behaves as a sample
       count rather than a property of the audio. */
    segdecodemax: num('segdecodemax', 9.2),
    /* Decoding lever (2026-12-16). The binding takes a decodingMethod and maxActivePaths; the app
       hardcoded greedy_search. Absent means shipped behaviour. Only these two values are honoured,
       so a typo cannot silently change the decode. */
    decoding: (q.get('decoding') === 'modified_beam_search' ? 'modified_beam_search' : 'greedy_search'),
    maxpaths: num('maxpaths', 4),
    /* Measurement knob for the preview path: the streaming recogniser is fed raw chunks with no
       gain, and a quiet clip produces nothing (2026-12-16). Absent means shipped behaviour. */
    /* 1 = reset the per-stream state at live-start (shipped). 0 reproduces the pre-96e8ba2 bug for
       a with/without measurement of the leak. */
    streamreset: num('streamreset', 1),
    /* Ceiling on the make-up gain. On this corpus the clamp, not the target, is what decides the
       audio for most clips (17 of 25 asked for 100x or more). */
    /* Third net: acoustic stability. One extra decode per DIGIT-CARRYING segment only. Measured
       2026-12-15 over 30 spoken numbers with a pre-registered falsifier (reject if >20% of
       as-is-correct clips change digits): 1 of 22 correct changed, 6 of 8 wrong changed, and it
       fires on the SINGLE recited case the digit-rate net cannot see. Trim only - the noise arm
       (3 of 8) was dropped from the guard because trim carries the signal, and because a -66 dBFS
       floor is digital silence, not a perturbation any real recording resembles. */
    /* OFF by default: measured on the LIVE path it flags 16 of 30 clips, half of them correct,
       against 1 of 22 on the file path it was calibrated on. File-path calibration does not
       transfer to live segments - the same thing happened to the digit-rate net. Turn it on with
       ?stability=1 only after it has been calibrated on live segments. */
    stability: num('stability', 0),
    /* Live-matched perturbation: the live path's boundary is already the VAD's decision, so a fixed
       trim measures boundary sensitivity. 'shift' re-decodes the same LENGTH of audio starting
       stabshift ms later, using the captured session audio, which moves the boundary instead of
       shortening the segment. */
    stabshift: num('stabshift', 20),
    /* HARD LOCALE SWITCH, not a default. The format rules are Indian; in another locale they would
       reject correct numbers, and a format net in the wrong locale is worse than no net because it
       fails loudly on valid input. Empty means OFF. Measured on an adversarial valid set 2026-12-15:
       it flags 3 of 6 correct numbers that sit outside the standard shapes (toll-free 1800,
       mobile + extension, international 00 prefix), so it is a marker and never a reject. */
    formatloc: (() => { try { return new URLSearchParams((self.location && self.location.search) || '').get('formatloc') || ''; } catch (e) { return ''; } })(),
    qualitycheck: num('qualitycheck', 0),
    trimtail: num('trimtail', 0),
    segpad: num('segpad', 0),
    segdither: num('segdither', 0),
    eplog: num('eplog', 0),
    /* vadminSilence is the VAD's own trailing-silence requirement. Exposed as a knob so the endpoint delay can be
       attributed: with the speech threshold at 0.35 changing nothing, the silence counter is the next candidate. */
    vadminSilence: num('vadminSilence', 0.55),
    /* phase=1 posts every boundary of a take from THIS clock (Date.now, the same epoch the page uses),
       so a timeline can be built without subtracting the audio-length counter from wall time. */
    phase: num('phase', 0),
    looprecov: (() => { try { return new URLSearchParams((self.location && self.location.search) || '').get('looprecov') || 'auto'; } catch (e) { return 'halves'; } })(),   // halves | prefix
    looprecovcut: num('looprecovcut', 0.95),  // fraction of the segment kept by the prefix recovery                 // 1 = report whether the recogniser says the stream ended (endpoint) after each decode         // seconds of noise-floor-matched dither appended instead of zeros               // seconds of silence appended to a segment before decode
    segnorm: num('segnorm', 0),             // >0 = scale each segment so its peak reaches this dBFS           // 1 = trim trailing near-silence from a segment before decoding   // 1 = re-decode each final in halves and report agreement   // seconds of new audio required before a partial re-decode        // 1 = disable the fallback guard entirely (measurement only)
    fallbackchunk: num('fallbackchunk', 8),   // seconds per chunk in the live-stop fallback decode
    /* Dec 12: padding is the default on the file path. Measured on 60 clean FLEURS clips:
       no pad 28.54%, pad 0.6/0.4 23.74%. The 0 dB babble set pays 11 points for it
       (133.99 -> 145.16) but is unusable at any setting (134% WER), so that penalty buys
       nothing worth protecting. An outcome gate (?padgate=cmp, decode twice and compare)
       was built and measured at 25.66% clean / 144.41% babble - it spends 1.9 points of
       clean accuracy to gain 0.75 on a broken case, so it stays behind the flag, not on. */
    padpre: num('padpre', 0.6),
    padpost: num('padpost', 0.4),
    padgate: q.get('padgate') || '',
    flatthr: num('flatthr', 0.30),
    ctxratio: num('ctxratio', 0.25),
    dropnoise: q.get('dropnoise') === '1',
    dumpsegs: q.get('dumpsegs') === '1',
    /* ?livedump=1 lists every live segment - including ones that produce no text - with its
       length and what it decoded to. Measurement knob, not a product setting: it exists because
       the live path lost six words on a clean 8 s clip and the segment table is what says whether
       they were never in a segment or were in one that was dropped. */
    livedump: q.get('livedump') === '1',
    /* Pre-roll for the live path, in seconds. The file path has padded 0.6 s before a segment since
       the padding work; the live path had nothing, so a VAD onset that fires late deleted the
       opening words of an utterance outright (measured 2026-12-14, clip 1536: 4.1 s of an 8.16 s
       clip in the only segment, WER 33.3% -> 8.3% when the threshold moved the onset earlier).
       Default 0 keeps tonight's behaviour until a measurement says otherwise. */
    /* SHIPPED: 1.5 s of pre-roll before the VAD trigger (2026-12-17). Measured on the 25 real clips: the
       corpus delta is 20.2% -> 19.1% with sd 7.5 over a mean of -1.3, so it is NOT a general accuracy
       improvement and must not be quoted as one. What it does is recover a named defect: the VAD fires
       about 1.1 s into the speech, so clips lose their opening words. On the clips that had a front
       deletion: 1598 35.3 -> 11.8, 1583 43.8 -> 34.4, 1531 20.0 -> 13.3, 1548 26.7 -> 20.0. Pre-roll 0.5
       and 1.2 both failed to recover 1548, so 1.5 is a measured choice, not a round number. It costs
       nothing measurable on average and removes a class of front error. ?preroll=0 disables it. */
    preroll: num('preroll', 1.5),
    /* ?prerollpad=silence fills the lookback with digital silence instead of the real preceding
       audio, at the same length. Measurement knob: it separates "the decoder is harmed by the
       CONTENT before the segment" from "the decoder is harmed by the extra LENGTH at a fixed
       segment". The geometry already proves the VAD does not move with the lookback, so a
       difference between the two arms is content and nothing else. */
    prerollpad: q.get('prerollpad') || 'speech',
    /* ?prerollauto=1 bounds the lookback by the silence actually available before the segment:
       min(preroll, start - previous segment end). The gap measurement is why - real preceding speech
       hurts (1620: 48.5% against 45.5%) while real preceding room tone helps (1548: 0.0% against
       40.0%), so the lookback must never reach past the previous segment's end. */
    prerollauto: q.get('prerollauto') === '0' ? false : true,   // on by default with the 1.5 s pre-roll above
    norm: q.get('norm') || '',
    decmethod: q.get('decmethod') || '',
    beam: num('beam', 4),
    maxseg: num('maxseg', 8),
    annotstrip: num('annotstrip', 0),
    bench: num('bench', 0),
    tailgate: num('tailgate', 0),
    overlap: num('overlap', 0),
    /* DEFAULT ON (2026-12-18). Was off since 2026-12-17 because it appended an invented sentence for six
       seconds of DIGITAL silence after a loud passage on /tmp/loudsilence.wav. The guards added that day
       (raw-peak floor, start derivation, trailing-silence rule) have closed that case: on this branch,
       two takes per arm on the committed bench/audio/loudsilence.wav, both arms return the two sentences
       and NOTHING for the silence, and the normalised arm returned the cleaner quiet sentence on both
       takes (raw arm garbled it differently each time: "Orthodox sects." / "is Orthodox.").
       The case for on: 25 clips, 504 words, two independent paired samples, retry gate on both arms -
       raw VAD 23.0% then 24.8%, normalised 13.3% then 14.1% (gaps 9.7 and 10.7 points, 13/5/7 then
       12/4/9 clips better/worse/same). It is also the STEADIER arm: five clips move by four errors or
       more between runs on raw, against a largest movement of five on normalised with the rest inside
       one or two. It touches the live mic feed only - liveFeed() is called on the offline live path, and
       the streaming branch (?liveengine=stream) never reaches it, so streaming latency is untouched.
       REVERT: ?vadnorm=0 restores the old behaviour with no code change. */
    vadnorm: num('vadnorm', 1),
    tailsilence: num('tailsilence', 1),
    /* ?segdump=1 posts each decoded segment's PCM as int16 base64, so the audio the live path actually
       feeds the decoder can be compared with the file path on the same clip. An instrument, not a fix. */
    segdump: num('segdump', 0),
    /* SHIPPED: a final chunk shorter than 1.7 s is not decoded (2026-12-16). Measured three ways:
       60 real clips 15.3% -> 14.1% with 10 clips better and 0 worse; the constructed negative fixture
       (a genuine 1.52 s "were hurt" that the engine turned into "Now let them have hope") stops
       fabricating, 41.2% -> 23.5%; and constructed band fixtures show genuine 1.85-2.05 s final
       utterances survive at 1.7 while a 2.0 s threshold deletes them and costs 15-20 points. 1.7 is
       the tightest value that covers every measured fabricating tail. ?finaldrop=0 disables it. */
    finaldrop: num('finaldrop', 1.7),
    snrthr: num('snrthr', 12),
    wholeclip: q.get('wholeclip') === '1',
    filewhole: q.get('wholeclip') !== '0',
    loops: num('loops', 0),
  };
})();
function fft512(re, im) {
  const N = re.length;
  for (let i = 1, j = 0; i < N; i++) {
    let bit = N >> 1;
    for (; j & bit; bit >>= 1) j ^= bit;
    j ^= bit;
    if (i < j) { let t = re[i]; re[i] = re[j]; re[j] = t; t = im[i]; im[i] = im[j]; im[j] = t; }
  }
  for (let len = 2; len <= N; len <<= 1) {
    const ang = -2 * Math.PI / len, wr = Math.cos(ang), wi = Math.sin(ang);
    for (let i = 0; i < N; i += len) {
      let cr = 1, ci = 0;
      for (let k = 0; k < len / 2; k++) {
        const ur = re[i + k], ui = im[i + k];
        const vr = re[i + k + len / 2] * cr - im[i + k + len / 2] * ci;
        const vi = re[i + k + len / 2] * ci + im[i + k + len / 2] * cr;
        re[i + k] = ur + vr; im[i + k] = ui + vi;
        re[i + k + len / 2] = ur - vr; im[i + k + len / 2] = ui - vi;
        const ncr = cr * wr - ci * wi; ci = cr * wi + ci * wr; cr = ncr;
      }
    }
  }
}
/* Spectral flatness (Wiener entropy) on 512-sample Hann frames: 0 = tonal, 1 = white.
   Babble sits high and steady; a single voice is harmonic and low. */
function segFeatures(x) {
  if (!x || !x.length) return {rms: 0, flat: 0};
  let s = 0;
  for (let i = 0; i < x.length; i++) s += x[i] * x[i];
  const rms = Math.sqrt(s / x.length);
  const N = 512, re = new Float64Array(N), im = new Float64Array(N), flats = [];
  for (let off = 0; off + N <= x.length; off += N) {
    for (let i = 0; i < N; i++) { re[i] = x[off + i] * (0.5 - 0.5 * Math.cos(2 * Math.PI * i / (N - 1))); im[i] = 0; }
    fft512(re, im);
    let logsum = 0, sum = 0;
    for (let k = 1; k < N / 2; k++) { const p = re[k] * re[k] + im[k] * im[k] + 1e-12; logsum += Math.log(p); sum += p; }
    flats.push(Math.exp(logsum / (N / 2 - 1)) / (sum / (N / 2 - 1)));
  }
  flats.sort((a, b) => a - b);
  return {rms, flat: flats.length ? flats[Math.floor(flats.length / 2)] : 0};
}

/* RETRY REPLAY (2026-12-18): a second pass over a finished take is asked for by the page and must not
   paint the screen - its partials and finals belong to a pass the page may throw away, so they are
   collected instead of shown. Only the three UI-bearing types are intercepted; diagnostics pass. */
let retryCollect = null;
function post(type, data, transfer) {
  if (retryCollect) {
    if (type === 'final') { retryCollect.texts.push((data && data.text) || ''); return; }
    if (type === 'partial' || type === 'final-replace') return;
  }
  const m = Object.assign({ type, __fromEngine: true }, data);
  if (__chan) __chan.dispatchEvent(new MessageEvent('message', { data: m }));
  else self.postMessage(m, transfer || []);
}

async function loadWasmModule(mod) {
  const Module = { locateFile: (p) => p };
  const wb = __BYTES[WASM_NAME[mod]];
  if (wb) Module.wasmBinary = wb;
  const ready = new Promise((resolve, reject) => {
    Module.onRuntimeInitialized = () => resolve(Module);
    Module.onAbort = (why) => reject(new Error('wasm aborted: ' + why));
  });
  RUNNERS[mod](Module);
  return ready;
}

function fsWrite(Module, path, bytes) {
  Module.FS.writeFile(path, bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes));
}

const modelLoads = {};  // modelId -> in-flight load promise (dedupes concurrent init/enable)
async function ensureAsr(modelId) {
  /* Whisper base.en probe (bench only): the record's "base.en stalls" note was written about
     the browser-Whisper line, not about the Moonshine models the app ships. Load it through the
     same wasm runtime so it can be measured on the same pipeline and clips. */
  if (modelId === 'whisper') {
    if (recognizers.whisper) { currentModel = 'whisper'; return; }
    if (!asrModule) asrModule = await loadWasmModule('asr');
    const dir = '/mdl-whisper';
    if (!asrModule.FS.analyzePath(dir).exists) asrModule.FS.mkdir(dir);
    const files = [['encoder.onnx', '/assets/model/whisper/encoder.onnx'], ['decoder.onnx', '/assets/model/whisper/decoder.onnx'], ['tokens.txt', '/assets/model/whisper/tokens.txt']];
    const tLoad = performance.now();
    for (const [local, url] of files) {
      const buf = new Uint8Array(await (await fetch(url)).arrayBuffer());
      fsWrite(asrModule, dir + '/' + local, buf);
      post('model-progress', { modelId: 'whisper', file: local, pct: 1 });
    }
    recognizers.whisper = new self.VaniAsrGlue.OfflineRecognizer({
      featConfig: { sampleRate: 16000, featureDim: 80 },
      modelConfig: {
        whisper: { encoder: dir + '/encoder.onnx', decoder: dir + '/decoder.onnx', language: 'en', task: 'transcribe', tailPaddings: -1, enableTokenTimestamps: 0, enableSegmentTimestamps: 0 },
        tokens: dir + '/tokens.txt', numThreads: 1, provider: 'cpu', debug: 0,
      },
    }, asrModule);
    currentModel = 'whisper';
    post('whisper-load', { ms: Math.round(performance.now() - tLoad) });
    return;
  }
  const spec = MODELS[modelId];
  if (!spec) throw new Error('unknown model id ' + JSON.stringify(modelId) + ' (expected one of: ' + Object.keys(MODELS).join(', ') + ')');
  if (!asrModule) asrModule = await loadWasmModule('asr');
  if (recognizers[modelId]) { currentModel = modelId; return; }
  // a second caller while the first load is in flight joins it instead of
  // double-downloading and double-writing the same FS files (tab OOM class)
  if (modelLoads[modelId]) { await modelLoads[modelId]; currentModel = modelId; return; }
  modelLoads[modelId] = (async () => {
  // per-model FS dir: tiny and base stay loaded side by side for refine
  const dir = '/mdl-' + modelId;
  if (!asrModule.FS.analyzePath(dir).exists) asrModule.FS.mkdir(dir);
  for (const [local, remote] of Object.entries(MODEL_FILES)) {
    let buf = __BYTES[spec.assetPrefix + remote] || null;
    if (!buf) buf = await idbGet(modelId + '/' + remote);
    if (!buf && spec.baseUrl) {
      buf = await download(spec.baseUrl + remote, (p, n) => post('model-progress', { modelId, file: local, pct: p, bytes: n }));
    }
    if (!buf) throw new Error('missing model asset ' + remote);
    fsWrite(asrModule, dir + '/' + local, buf);
    post('model-progress', { modelId, file: local, pct: 1 });
    /* Cache ALWAYS, not only when baseUrl is set. When the assets come from __BYTES (the
       bundled/offline path) the JS copy is deleted on the next line, so without an IndexedDB
       copy there is nothing left to rebuild a recogniser from: measured 2026-12-14, a rebuild
       after an abort failed with "missing model asset encoder_model.ort" and the page stayed
       dead for every later recording. */
    await idbPut(modelId + '/' + remote, buf);  // cache for next launch and for a rebuild
    delete __BYTES[spec.assetPrefix + remote];  // let the JS copy be collected
    buf = null;
  }
  recognizers[modelId] = new self.VaniAsrGlue.OfflineRecognizer({
    featConfig: { sampleRate: 16000, featureDim: 80 },
    modelConfig: {
      moonshine: { preprocessor: '', encoder: dir + '/encoder.ort', uncachedDecoder: '', cachedDecoder: '', mergedDecoder: dir + '/decoder.ort' },
      tokens: dir + '/tokens.txt', numThreads: 1, provider: 'cpu', debug: 0,
    },
    decodingMethod: HARNESS.decmethod || 'greedy_search',
    maxActivePaths: HARNESS.beam,
  }, asrModule);
  currentModel = modelId;
  // without refine only the active model stays resident
  if (!refineWanted) freeModel(modelId === 'tiny' ? 'base' : 'tiny');
  })();
  try { await modelLoads[modelId]; } finally { delete modelLoads[modelId]; }
}
function freeModel(modelId) {
  if (recognizers[modelId]) { recognizers[modelId].free(); recognizers[modelId] = null; }
}

/* ---- speculative refine: draft fast, verify slow ----
   Tiny drafts every final instantly; when refine is on, base re-decodes the
   same segment in the background and the app swaps the text in. The
   llama.cpp speculative-decoding pattern mapped to ASR. Refine never runs
   while the mic is live: the engine shares the UI thread, so a base decode
   mid-dictation would stall the words coming out. */
let refineWanted = false;
let refineReady = false;
let refineLoading = false;
let refineEpoch = 0; // an OFF click invalidates a pending async ON completion
let refineDegradedPosted = false;
let segSeq = 0;
const refineQueue = [];
let refineRunning = false;

async function setRefine(on) {
  if (!on) {
    ++refineEpoch;
    refineWanted = false;
    refineQueue.length = 0;
    refineReady = false;
    // If the download is still running, its completion will free base.
    if (!modelLoads.base) freeModel('base');
    post('refine-state', { on: false });
    return;
  }
  // Duplicate ready-resume and toggle change must join the same load.
  if (refineWanted && (refineReady || refineLoading)) return;
  const epoch = ++refineEpoch;
  refineWanted = true;
  post('refine-state', { on: true, status: 'loading' });
  refineLoading = true;
  try {
    const keep = currentModel;
    await ensureAsr('base');
    // A toggle-off during the 141 MB download wins. Never resurrect an
    // unwanted model or post a stale "ready" after OFF.
    if (epoch !== refineEpoch || !refineWanted) {
      if (!modelLoads.base) freeModel('base');
      return;
    }
    currentModel = keep;
    refineReady = true;
    refineDegradedPosted = false;
    post('refine-state', { on: true, status: 'ready' });
    pumpRefine();
  } catch (e) {
    if (epoch === refineEpoch && refineWanted) {
      refineReady = false;
      refineWanted = false;
      post('refine-state', { on: false, status: 'unavailable', message: (e && e.message) || String(e) });
    }
  } finally {
    if (epoch === refineEpoch) refineLoading = false;
  }
}

function pumpRefine() {
  if (refineRunning || !refineReady || !refineQueue.length) return;
  if (liveActive || liveIntent) return;  // never steal the thread mid-dictation
  refineRunning = true;
  (async () => {
    while (refineQueue.length && refineReady && !liveActive && !liveIntent) {
      const job = refineQueue.shift();
      await new Promise((r) => setTimeout(r, 0));  // let the UI breathe between decodes
      try {
        const text = decodeWith('base', job.samples);
        if (text) post('final-refined', { segId: job.segId, text });
      } catch (e) {
        if (!refineDegradedPosted) {
          refineDegradedPosted = true;
          post('refine-state', { on: true, status: 'error', message: (e && e.message) || String(e) });
        }
      }
      post('refine-status', { pending: refineQueue.length });
    }
    refineRunning = false;
  })();
}

async function ensureVad() {
  if (vad) return;
  if (!vadModule) vadModule = await loadWasmModule('vad');
  vad = self.VaniVadGlue.createVad(vadModule, {
    sileroVad: { model: './silero_vad.onnx', threshold: HARNESS.vadthr, minSpeechDuration: 0.25, minSilenceDuration: HARNESS.vadminSilence, maxSpeechDuration: 8, windowSize: VAD_WIN }, // 8s: wasm decode aborts past ~10s in one segment (measured); stay well under
    sampleRate: 16000, numThreads: 1, provider: 'cpu', debug: 0,
  });
}

let initLoadState = null;
let denoiserPromise = null;
let denoiseWanted = false;
let seWarmTimer = null;
/* The inline engine shares the UI thread: compiling the 12MB SE wasm while
   the user is mid-first-dictation stalls live partials for seconds (measured
   in the latency lab). Warm it only when the mic is idle. */
function scheduleDenoiseWarm() {
  if (!denoiseWanted || denoiser || denoiserPromise) return;
  clearTimeout(seWarmTimer);
  seWarmTimer = setTimeout(() => {
    if (liveActive || liveIntent) { scheduleDenoiseWarm(); return; } // retry after this dictation
    ensureDenoiser()
      .then(() => { if (denoiseWanted) { useDenoise = true; post('denoise-ready', {}); post('denoise-state', { on: true, status: 'ready' }); } })
      .catch((e) => { useDenoise = false; denoiseWanted = false; post('denoise-unavailable', { message: (e && e.message) || String(e) }); post('denoise-state', { on: false, status: 'unavailable' }); });
  }, 2000);
}
/* The denoiser's wasm is fetched on demand (js/assets.js lazySe) so the first visit does not pay
   12.5 MB for a toggle that is off by default. If the bytes are not here yet, ask the page for them
   and wait rather than failing: the page answers with a se-assets message. */
let seAssetsResolve = null;
function ensureSeBytes() {
  if (__BYTES[WASM_NAME.se]) return Promise.resolve();
  post('se-assets-needed', {});
  return new Promise((resolve, reject) => {
    seAssetsResolve = resolve;
    setTimeout(() => { if (seAssetsResolve === resolve) { seAssetsResolve = null; reject(new Error('speech-enhancement assets were not supplied within 30 s')); } }, 30000);
  });
}
function ensureDenoiser() {
  if (denoiser) return Promise.resolve();
  if (denoiserPromise) return denoiserPromise; // background warm and explicit toggle can race
  denoiserPromise = (async () => {
    await ensureSeBytes();
    if (!seModule) seModule = await loadWasmModule('se');
    denoiser = self.VaniSeGlue.createOfflineSpeechDenoiser(seModule, {
      model: { gtcrn: { model: './gtcrn.onnx' }, numThreads: 1, provider: 'cpu', debug: 0 },
    });
  })().catch((e) => { denoiserPromise = null; throw e; });
  return denoiserPromise;
}

/* Greedy decoding of unresolvable audio emits runs and cycles of one word ("Bo Bo Bo"
   ninety-nine times on a padded segment boundary; the same shape inside 0 dB babble).
   Collapse a run of one word to one, and a 1-3 word pattern repeated 3+ times to one
   copy. Measured: neutral on clean padded clips, -15 to -21 points WER on the 0 dB set. */
function collapseRepeats(text) {
  if (!text || !HARNESS.loops) return text;
  const k = w => w.toLowerCase().replace(/[^a-z0-9']/g, '');
  const words = text.trim().split(/\s+/);
  if (words.length < 4) return text;
  const out = [];
  let i = 0;
  let collapsed = false;
  while (i < words.length) {
    let hit = false;
    for (let p = 1; p <= 3; p++) {
      if (i + 2 * p > words.length) break;
      let reps = 1;
      while (i + (reps + 1) * p <= words.length) {
        let same = true;
        for (let q = 0; q < p; q++) if (k(words[i + q]) !== k(words[i + reps * p + q])) { same = false; break; }
        if (!same) break;
        reps++;
      }
      if (reps >= 3) { for (let q = 0; q < p; q++) out.push(words[i + q]); i += reps * p; hit = true; collapsed = true; break; }
    }
    if (!hit) { out.push(words[i]); i++; }
  }
  /* The representative of a removed run carries that word's punctuation with it, so a run at
     the end of the text leaves "no," behind. A trailing comma or colon is never something the
     view should produce: strip it from the last surviving word, only when a run was removed. */
  if (collapsed && out.length) out[out.length - 1] = out[out.length - 1].replace(/[,;:]+$/, '');
  return out.join(' ');
}
/* Outcome-based padding gate: decode the segment without context and with it, then keep the
   padded text only when it CONTAINS the unpadded text as a contiguous run (at most one
   difference) and has more words - i.e. padding recovered an edge, not invented content.
   Any other disagreement keeps the unpadded decode. */
/* Non-speech annotations. Whisper emits captions for audio events - "[ Sound Effects ]",
   "[gunshot]", "(gun firing)", "(motor running)" - and one of them lands at the end of a segment
   as a word the user never said (measured 2026-12-16 on the file path: 1633, 1549, 1593, 1605).
   The strip is a CLOSED vocabulary and the bracket must hold nothing else, because stripping any
   parenthesised text would eat real content such as "(2026)" or an aside. Every removal is logged
   with the vocabulary version so a deletion is auditable rather than silent. */
const ANNOT_VOCAB_VERSION = 1;
const ANNOT_VOCAB = ['sound effects', 'gunshot', 'gun firing', 'motor running', 'laughter', 'applause', 'music', 'silence', 'blank audio', 'inaudible', 'no speech'];
function stripAnnotations(text) {
  if (!text) return {text: text, removed: []};
  const removed = [];
  const out = String(text).replace(/[\[\(]([^\[\]\(\)]{1,40})[\]\)]/g, (m, inner) => {
    const k = inner.toLowerCase().replace(/[_-]+/g, ' ').replace(/\s+/g, ' ').replace(/[^a-z ]/g, '').trim();
    if (!ANNOT_VOCAB.includes(k)) return m;
    removed.push(inner.trim());
    return '';
  }).replace(/\s+/g, ' ').trim();
  return {text: out, removed};
}
function chooseDecode(a, b) {
  const A = (a || '').trim().split(/\s+/).filter(Boolean), B = (b || '').trim().split(/\s+/).filter(Boolean);
  const k = w => w.toLowerCase().replace(/[^a-z0-9']/g, '');
  if (!A.length && !B.length) return {text: '', why: 'both-empty'};
  if (!A.length) return {text: b, why: 'unpadded-empty'};
  if (!B.length) return {text: a, why: 'padded-empty'};
  const ka = A.map(k), kb = B.map(k);
  if (ka.join(' ') === kb.join(' ')) return {text: a, why: 'agree'};
  /* Position, not distance: padding can legitimately change the START (the VAD trims
     onsets) and the END (a segment may be cut). It cannot legitimately change the MIDDLE.
     Align the two word lists and accept the padded decode only when every difference sits
     in the first or last EDGE words. */
  const EDGE = 3;
  const n = ka.length, m = kb.length;
  const dp = Array.from({length: n + 1}, () => new Array(m + 1).fill(0));
  for (let i = 1; i <= n; i++) dp[i][0] = i;
  for (let j = 1; j <= m; j++) dp[0][j] = j;
  for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++) {
    dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + (ka[i - 1] === kb[j - 1] ? 0 : 1));
  }
  let i = n, j = m, middle = 0, edge = 0;
  while (i > 0 || j > 0) {
    const diag = i > 0 && j > 0 ? dp[i - 1][j - 1] + (ka[i - 1] === kb[j - 1] ? 0 : 1) : Infinity;
    const up = i > 0 ? dp[i - 1][j] + 1 : Infinity;
    const left = j > 0 ? dp[i][j - 1] + 1 : Infinity;
    if (diag <= up && diag <= left) {
      if (ka[i - 1] !== kb[j - 1]) { if (i <= EDGE || i > n - EDGE) edge++; else middle++; }
      i--; j--;
    } else if (up <= left) { if (i <= EDGE || i > n - EDGE) edge++; else middle++; i--; }
    else { if (i <= EDGE || i > n - EDGE) edge++; else middle++; j--; }
  }
  if (middle === 0 && edge > 0 && m > n) return {text: b, why: 'padded-edges-only'};
  if (middle === 0 && edge === 0) return {text: a, why: 'agree'};
  return {text: a, why: 'keep-unpadded'};
}
/* A transcript cannot be faster than a person can speak. Measured 2026-12-13 on noise with no
   speech in it: white noise decodes to 14.88 words per second of audio (a decoder loop - "the
   same as the same as the same as"), against a worst real-speech clip of 8.60 and a speech
   median of 2.2-2.3. Fast human speech tops out around 5-6 words per second, so a ceiling at
   12 removes the runaway class with ~25% headroom on the speech side.
   What it does NOT do: babble with no speech sits at 2.65 wps, a plausible rate, so this
   cannot see it. It is a guard for the runaway class only, not a fix for noise transcription.
   Rates are per decode call (per segment on the file path), which is sharper than the
   per-clip figures the benches report. */
const MAX_WORDS_PER_SEC = 12;
/* Observable, because a silent discard needs an audit: every discarded segment is kept with
   its text and rate, and the app can tell "nothing was heard" from "everything was heard and
   discarded" - two different experiences that both look like an empty transcript. */
const discards = [];
/* Work counters: hardware-independent units for the on-device claim. Decoded audio seconds per
   audio second says how many passes the engine makes; tokens per audio second says how much text
   it commits. Both are counts, not timings, so they mean the same thing on a phone. */
const WORK = { decodeCalls: 0, decodedSamples: 0, tokens: 0 };
let guardDrops = 0;
let segGuardFires = 0;
let lastGuardShape = null;   // 'attractor' | 'density' - what the last guard firing looked like   // guard firings within the current segment: 1 = single terminal repetition
let lastDecodeError = null;
let asrReinit = null;      // in-flight re-init, so concurrent decodes do not each rebuild
let rebuildsThisSession = 0;   // reset at live-start; a clip that always aborts must not rebuild forever
const MAX_REBUILDS = 3;
/* An abort leaves the recogniser unusable. Rebuild it once; coalesce callers onto one rebuild. */
function reinitAsr(modelId) {
  if (asrReinit) return asrReinit;
  if (rebuildsThisSession >= MAX_REBUILDS) {
    post('engine-reinit', { model: modelId || currentModel, cause: 'cap-reached', ok: false });
    return Promise.resolve();
  }
  rebuildsThisSession++;
  const m = modelId || currentModel;
  try { if (recognizers[m] && recognizers[m].free) recognizers[m].free(); } catch (e) {}
  recognizers[m] = null;
  asrReinit = ensureAsr(m)
    .then(() => { post('engine-reinit', { model: m, cause: 'rebuilt', ok: true }); })
    .catch(err => { post('engine-reinit', { model: m, cause: 'reinit-failed', err: String((err && err.message) || err) }); })
    .finally(() => { asrReinit = null; });
  return asrReinit;
}
let recoveredLoops = 0;
function asrDecode(samples, depth) {
  let raw;
  try {
    raw = decodeWith(currentModel, samples);
  } catch (err) {
    /* An emscripten abort leaves the wasm runtime unusable, so without this ONE bad session
       kills transcription for the rest of the page's life: the person records again and gets
       nothing, with no reason shown, because the module is already dead. Drop the recogniser so
       the next decode rebuilds it, and say so. Measured 2026-12-14: the abort is an uncaught C++
       exception thrown inside the decode (___cxa_throw / __Unwind_RaiseException). */
    lastDecodeError = String((err && err.message) || err);
    post('engine-reinit', { model: currentModel, cause: 'decode-abort', err: lastDecodeError });
    reinitAsr(currentModel);
    return '';
  }
  const text = collapseRepeats(raw);
  if (text) WORK.tokens += text.trim().split(/\s+/).filter(Boolean).length;
  const dur = samples.length / 16000;
  if (!text || !dur) return text;
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  if (words / dur > MAX_WORDS_PER_SEC) {
    guardDrops++;
    if (discards.length < 500) discards.push({ words, audio_s: Math.round(dur * 100) / 100, wps: Math.round((words / dur) * 10) / 10, text: text.slice(0, 200) });
    if (typeof window !== 'undefined') window.__VANI_DISCARDS = discards;
    /* WHERE the attractor starts, as a fraction of the transcript: count the trailing run of
       repeated tokens and report the position where the repetition begins. If every firing lands
       near the end, the prefix cut cannot truncate real speech. */
    {
      const toks = text.trim().split(/\s+/).filter(Boolean);
      let run = 1;
      for (let i = toks.length - 2; i >= 0 && toks[i].toLowerCase() === toks[toks.length - 1].toLowerCase(); i--) run++;
      /* TWO SHAPES trip this guard and they are not the same defect:
         - attractor: a long trailing run of one repeated token (1573: 65 of 93).
         - density: a transcript simply too long for its segment, no repetition (1557: 22 words in
           1.54 s, trailing run 1).
         Only the attractor is a decoder loop; a density failure is a bad segment, and truncating it
         makes an already-too-long transcript shorter. The recovery therefore depends on the shape. */
      lastGuardShape = run >= 3 ? 'attractor' : 'density';
      post('guard-fire', { audio_s: Math.round(dur * 100) / 100, words: toks.length, trailing_run: run, shape: lastGuardShape, rep_start_frac: Math.round((toks.length - run) / Math.max(1, toks.length) * 1000) / 1000 });
    }
    /* A discarded loop is not the end of the story. Decode the same audio in halves and keep the
       result if it clears the SAME guard; report it as `repetition-recovered` so a recovered clip
       is never counted as a clean one. Measured 2026-12-14: halving a buffer that loops or aborts
       decodes cleanly, and this is the same mechanism that recovered clips 1526 and 1616. */
    /* Recovery choice: a single terminal repetition (first firing on this segment) is best served by
       the cheap prefix cut; repeated re-entry is served by halving, which is what shipped before.
       Measured 2026-12-14: 1573 fires once and the prefix cut is better on both WER and calls; 1557
       fires three times and the prefix cut costs three extra decodes. */
    if (!depth) segGuardFires++;
    const usePrefix = HARNESS.looprecov === 'prefix' || (HARNESS.looprecov === 'auto' && segGuardFires === 1 && lastGuardShape === 'attractor');
    if (!depth && samples.length >= 16000 && usePrefix) {
      /* Prefix recovery: the transcript is correct up to the final word and then repeats it, so
         drop the tail and decode what remains. Cheaper than halving (one decode instead of two). */
      const keep = Math.max(16000, Math.floor(samples.length * Math.max(0.3, Math.min(0.98, HARNESS.looprecovcut))));
      const head = asrDecode(samples.subarray(0, keep), 1);
      const w = head ? head.trim().split(/\s+/).filter(Boolean).length : 0;
      if (head && w / dur <= MAX_WORDS_PER_SEC) {
        recoveredLoops++;
        post('repetition-recovered', { audio_s: Math.round(dur * 100) / 100, words: w, guard_words: words, prefix_cut: keep / samples.length });
        return head;
      }
    }
    if (!depth && samples.length >= 16000) {
      const mid = Math.floor(samples.length / 2);
      const a = asrDecode(samples.subarray(0, mid), 1);
      const b = asrDecode(samples.subarray(mid), 1);
      const joined = ((a || '') + ' ' + (b || '')).trim();
      const w2 = joined ? joined.split(/\s+/).filter(Boolean).length : 0;
      if (joined && w2 / dur <= MAX_WORDS_PER_SEC) {
        recoveredLoops++;
        post('repetition-recovered', { audio_s: Math.round(dur * 100) / 100, words: w2, guard_words: words });
        return joined;
      }
    }
    return '';
  }
  return text;
}
let lastResultKeys = null, lastResultJson = null;
function decodeWith(modelId, samples) {
  WORK.decodeCalls++;
  WORK.decodedSamples += samples.length;
  const rec = recognizers[modelId];
  if (!rec) throw new Error('model not loaded: ' + modelId);
  const stream = rec.createStream();
  stream.acceptWaveform(16000, samples);
  rec.decode(stream);
  let ep = null;
  if (HARNESS.eplog) { try { ep = rec.isEndpoint ? !!rec.isEndpoint(stream) : null; } catch (e) { ep = 'err'; } }
  const r = rec.getResult(stream);
  /* MEASUREMENT KNOB: what the recogniser actually returns. The wrapper maps the result JSON
     straight through, so whether per-token or per-segment probabilities exist at all is a question
     about this object, not about the engine's design - and a confidence-based guard needs them. */
  try { lastResultKeys = Object.keys(r); lastResultJson = JSON.stringify(r).slice(0, 800); } catch (e) {}
  stream.free();
  if (HARNESS.eplog) post('endpoint-log', { endpoint: ep, samples: samples.length });
  return (r.text || '').trim();
}
function denoisePcm(pcm) {
  const out = denoiser.run(pcm, 16000);
  return out.samples;
}

/* ---- live dictation ---- */
let liveActive = false;
let liveIntent = false; // mic pressed, audio stack still coming up (app tells us)
let liveIntentTimer = null;
let livePending = [];
let livePendingLen = 0;
/* Grow-once speech buffer avoids O(utterance²) full-array copies on partials. */
let speechBuf = new Float32Array(16000 * 8);
let speechLen = 0;
function speechPush(win) {
  if (speechLen + win.length > speechBuf.length) {
    const next = new Float32Array(Math.max(speechBuf.length * 2, speechLen + win.length));
    next.set(speechBuf.subarray(0, speechLen)); speechBuf = next;
  }
  speechBuf.set(win, speechLen); speechLen += win.length;
}
/* MEASUREMENT KNOB, not a product setting: ?seglivecap=<seconds> force-finalizes the
   open segment once it reaches that age, so a cap can be measured without editing this
   bundle per run. Absent, invalid or zero = today's behaviour: no cap. */
const LIVE_CAP_SAMPLES = (() => {
  try {
    const v = Number(new URLSearchParams((self.location && self.location.search) || '').get('seglivecap'));
    return Number.isFinite(v) && v > 0 ? Math.round(v * 16000) : 0;
  } catch (e) { return 0; }
})();
/* Partial previews decode only the last LIVE_WINDOW_S seconds of the open segment.

   This is now a product setting, not a measurement knob, because the measurement said so: the
   live path re-decodes the whole open segment on every partial, about 17 times per 7 s segment,
   which is more decode than realtime allows. Measured 2026-12-13 on a 79 s session, in a worker
   so the page could not freeze and hide it: whole-segment partials grew the queue until a final
   arrived 24.7 s after its audio, and the same session with a 2 s window kept every final inside
   1.4 s with a byte-identical transcript - partials are preview and never reach the transcript.
   ?segwindow=<seconds> overrides it; ?segwindow=0 restores whole-segment partials. */
const LIVE_WINDOW_S = (() => {
  try {
    const q = new URLSearchParams((self.location && self.location.search) || '').get('segwindow');
    if (q === '0') return 0;                    // whole-segment partials, for comparison only
    const v = Number(q);
    /* 1 s, not 2: the tuned configuration measured 1.78 decoded seconds per audio second at
       realtime against the shipped 4.22, with WER identical on every clip compared. The cost is a
       preview that updates less often and sees 1 s of context instead of 2 - recorded here and in
       the commit because no ratio table shows it. */
    return Number.isFinite(v) && v > 0 ? v : 1;
  } catch (e) { return 2; }
})();
const LIVE_WINDOW_SAMPLES = Math.round(LIVE_WINDOW_S * 16000);
/* MEASUREMENT KNOBS (see the cap/window knobs above). ?segpreview=splice builds the
   preview from a committed prefix plus a bounded tail decode; ?segpreview=both emits
   every partial in both forms so the boundary can be diffed. Default: today's behaviour. */
const PREVIEW_MODE = (() => {
  try { return new URLSearchParams((self.location && self.location.search) || '').get('segpreview') || ''; } catch (e) { return ''; }
})();
const PREVIEW_TAIL = 16000;      // 1 s tail decode
const PREVIEW_OVERLAP = 6400;    // 0.4 s of re-decoded overlap for reconciliation
let previewPrefix = '', previewPrefixLen = 0;
/* Append-only preview (2026-12-13). The preview is the text the person watches while they
   speak, and a preview that takes words back cannot be trusted: measured on 79 s of speech,
   the previous whole-segment preview took text back on 69 of 107 updates (80 of 90 once the
   partial window was bounded). So the published preview only ever appends. The decoder may
   revise an earlier word; when it does, this holds the preview where it stands until the next
   decode agrees again, and publishes the extension at that point. Nothing already shown is
   ever withdrawn, so a partial always starts with the previous partial of the same segment.
   previewShownWords is per segment and is reset when a segment finishes or a take starts. */
/* Revocable-head preview (2026-12-17): the provisional line is REPLACED on each update instead of
   appended to, because append-only can never repair a wrong opening - measured on 1548 and 1510, the
   first published line was "Oh, someone." / "And also." and stayed at the head of the line for the
   rest of the take. Overlap agreement decides WHEN to update, not what may be shown. */
let previewReplaceCount = 0;
let previewShownWords = [];   // what the person can see, only ever grows
let previewPrevFresh = [];    // the previous decode of this segment, the confirmation source
let segNo = 0;                // segments finished, whether or not they produced text
const previewWord = (w) => String(w).toLowerCase().replace(/[’']/g, '').replace(/[^\p{L}\p{N}]/gu, '');
const previewEq = (a, b) => previewWord(a) === previewWord(b);
const previewRangeEq = (a, ai, b, bi, n) => { for (let j = 0; j < n; j++) if (!previewEq(a[ai + j], b[bi + j])) return false; return true; };
/* Append-only preview by confirmation.

   A word is published only after two consecutive decodes have produced it in the same place.
   The new decode is matched against the tail of the previous one; the matched run is the region
   both decodes agree on, and it is the only thing that gets appended. Published text is
   therefore always an extension of what is already shown: nothing is retracted, and nothing is
   appended twice.

   Why confirmation and not just "append whatever is new": measured on 79 s of speech, appending
   each decode's new words without confirmation duplicated text badly (240 words published for a
   116-word transcript, "turn off air conditioners" ten times), because when the decoder loops the
   overlap lands inside the loop and every pass appends more of it. A word has to be seen twice
   before it is safe to show. The cost is one decode step of delay, and it is measured: the
   preview trails the speech by that step for as long as the two decodes keep agreeing. */
function appendOnlyPreview(text) {
  const fresh = String(text || '').split(/\s+/).filter(Boolean);
  if (!fresh.length) return '';
  const prev = previewPrevFresh;
  previewPrevFresh = fresh;
  if (!prev.length) return '';            // first decode of the segment confirms nothing yet
  const lim = Math.min(prev.length, fresh.length);
  let k = 0;
  for (let kk = lim; kk > 0; kk--) { if (previewRangeEq(prev, prev.length - kk, fresh, 0, kk)) { k = kk; break; } }
  if (k === 0) return '';
  const confirmed = prev.slice(prev.length - k);
  let already = 0;
  const maxA = Math.min(confirmed.length, previewShownWords.length);
  for (let a = maxA; a > 0; a--) { if (previewRangeEq(previewShownWords, previewShownWords.length - a, confirmed, 0, a)) { already = a; break; } }
  if (already >= confirmed.length) return '';
  previewShownWords = previewShownWords.concat(confirmed.slice(already));
  return previewShownWords.join(' ');
}
function mergePreview(prefix, tail) {
  const pw = prefix.split(/\s+/).filter(Boolean), tw = tail.split(/\s+/).filter(Boolean);
  let k = Math.min(pw.length, tw.length);
  for (; k > 0; k--) {
    if (pw.slice(pw.length - k).join(' ').toLowerCase() === tw.slice(0, k).join(' ').toLowerCase()) break;
  }
  return pw.concat(tw.slice(k)).join(' ');
}
let inSpeech = false;
/* Window counter and the window index each segment began on (2026-12-17). The VAD decides per 512-
   sample window, so a segment start is always a multiple of 512 by construction - the question is
   whether two runs of the same clip begin on the SAME window index. A one-step difference is 32 ms,
   which on a 420 ms preview window is 7.6% of it and enough to change the decode completely. */
let vadWinCount = 0, segOnsetWin = -1, segOnsetCaptureLen = -1;
/* WHAT CLOSED THE SEGMENT (measurement, 2026-12-18). The live path's loss sits in takes whose first
   segment is short - 0.15 s and 0.82 s on clips 1573 and 1620 - and a close that early has to be named
   before any fix is chosen. Recorded per segment: the reason (endpoint, cap, flush), how many 32 ms
   windows of non-detection preceded it, and the tail energy of the audio at the close. */
let segCloseReason = 'endpoint', segCloseSilWins = 0, vadSilenceRun = 0;
/* did this session ever produce words? The VAD can miss a whole clip (10 dB babble,
   measured 2026-12-13), in which case the person gets a blank transcript even though the
   audio is there and the engine can read it. live-stop falls back to one decode of the
   whole buffer when nothing was produced. */
let liveProduced = false;
let finalSeen = false;   // set only where a FINAL is committed; liveProduced also turns true on a partial
let lastPartialAt = 0;
let lastPartialLen = 0;   // speechLen at the last whole-segment partial decode
let captureChunks = [];
let captureLen = 0;
let liveTiming = { decodeMs: 0, audioMs: 0 };
let denoiseFails = 0, denoiseDegradedPosted = false;
/* Denoise failures fall back to raw audio (correct), but silently: after a
   run of failures the toggle is lying to the user, so say so once. */
function denoiseOrRaw(pcm) {
  try {
    const out = denoisePcm(pcm);
    denoiseFails = 0;
    return out;
  } catch (e) {
    denoiseFails++;
    if (!denoiseDegradedPosted && denoiseFails >= 2) {
      denoiseDegradedPosted = true;
      post('denoise-degraded', { message: (e && e.message) || String(e) });
    }
    return pcm;
  }
}

function concat(chunks, len) {
  const out = new Float32Array(len); let o = 0;
  for (const c of chunks) { out.set(c, o); o += c.length; }
  return out;
}

let liveVadPeak = 0;
/* DETECTED SPEECH SAMPLES for the take (2026-12-18). The truncation gate divided words by the clip's
   duration, and a fixture with 12 s of silence appended took a PERFECT 21-of-21 transcript to 0.81
   words/s and tripped a 0.85 floor - a false positive on exactly the person who pauses before speaking.
   The denominator that means something is the speech the VAD actually found, so it is counted here and
   reported with the take. */
let detectedSamples = 0;
let phaseFirstFrame = false;
function liveFeed(chunk) {
  if (HARNESS.phase && !phaseFirstFrame) { phaseFirstFrame = true; post('phase', {name: 'first-frame', at: Date.now(), samples: chunk.length}); }
  captureChunks.push(chunk); captureLen += chunk.length;
  livePending.push(chunk); livePendingLen += chunk.length;
  while (livePendingLen >= VAD_WIN) {
    const buf = concat(livePending, livePendingLen);
    const win = buf.subarray(0, VAD_WIN);
    const rest = buf.subarray(VAD_WIN);
    livePending = rest.length ? [rest] : [];
    livePendingLen = rest.length;
    /* LEVEL-NORMALISED VAD INPUT (2026-12-17). Measured: after a passage at peak 1.00 the VAD returned
       "no speech" for 8 s while the window peaks were 0.08-0.14 - the same levels it had been calling
       speech at 100% six seconds earlier. So its decisions depend on the absolute level of what came
       before it, which a speech/non-speech classifier should not. The VAD is fed a scaled copy held
       near a fixed target, while the decoder still gets the raw audio: speechPush and the segment
       decode below use the untouched window and the raw capture buffer. */
    let pkWin = 0;
    for (let i = 0; i < win.length; i++) { const a = win[i] < 0 ? -win[i] : win[i]; if (a > pkWin) pkWin = a; }
    const phasePkWin = pkWin;
    liveVadPeak = Math.max(pkWin, liveVadPeak * 0.99);
    const vg = HARNESS.vadnorm ? Math.max(0.05, Math.min(8, 0.1 / Math.max(liveVadPeak, 1e-4))) : 1;
    if (Math.abs(vg - 1) > 0.02) {
      const scaled = new Float32Array(win.length);
      for (let i = 0; i < win.length; i++) scaled[i] = win[i] * vg;
      vad.acceptWaveform(scaled);
    } else {
      vad.acceptWaveform(win);
    }
    vadWinCount++;
    const detected = vad.isDetected();
    if (detected) { detectedSamples += win.length; vadSilenceRun = 0; vadSpeechEndSamples = captureLen; } else vadSilenceRun++;
    /* Measurement only: the VAD's own decision and the window's peak, per 32 ms window, so a segmenter
       that goes deaf after a loud passage can be seen doing it instead of inferred from the segment
       list. 2026-12-16: on a clip with a loud passage the VAD emitted nothing for 9.3 s afterwards. */
    try {
      const tr = (self.__VANI_VAD || (self.__VANI_VAD = []));
      self.__VANI_VADN = (self.__VANI_VADN || 0) + 1;
      if (tr.length < 8000) {
        let pk = 0; for (let i = 0; i < win.length; i++) { const a = win[i] < 0 ? -win[i] : win[i]; if (a > pk) pk = a; }
        /* Index, not captureLen: captureLen resets inside a take, which collapsed 766 windows into the
           first three seconds and made a real series look like three seconds of data. Each window is
           32 ms, so time = index * 32 ms and the axis cannot lie. */
        /* The peak is rounded to two decimals, which is fine for loud audio and useless for quiet: every
           window of a clip peaking at -47.7 dBFS rounds to 0.00, so the clip's own maximum reads as 0 and
           a threshold set relative to it has nothing to stand on (measured 2026-12-18: span of 3 to 18
           windows on the quiet clips against 165 to 263 on the loud ones, which was a table of the
           rounding). The fourth field is the same level in dBFS at 0.1 dB, which is scale-free and is
           what any relative measure must read. */
        const db = Math.round(200 * Math.log10(Math.max(pk, 1e-6))) / 10;
        tr.push([self.__VANI_VADN, detected ? 1 : 0, Math.round(pk * 100) / 100, db]);
      }
    } catch (e) {}
    if (HARNESS.phase) post('phase', {name: 'vadwin', at: Date.now(), detected: !!detected, pk: Math.round(phasePkWin * 1e4) / 1e4,
      peak_track: Math.round(liveVadPeak * 1e4) / 1e4, in_speech: inSpeech, speech_s: Math.round(speechLen / 160) / 100});
    if (detected) {
      if (!inSpeech) { inSpeech = true; speechLen = 0; lastPartialAt = 0; lastPartialLen = 0; segOnsetWin = vadWinCount - 1; segOnsetCaptureLen = captureLen; }
      speechPush(win);
    } else if (inSpeech) {
      speechPush(win);
    }
    while (!vad.isEmpty()) {
      const seg = vad.front(); vad.pop();
      segCloseReason = 'endpoint'; segCloseSilWins = vadSilenceRun;
      /* A flushed segment may carry no start index. Without one the raw-audio guard cannot verify it,
         and an unverifiable segment is exactly where an invented sentence came from (2026-12-17), so
         the position is derived from the capture instead of left undefined. */
      const st = Number.isFinite(seg.start) ? seg.start : Math.max(0, captureLen - (seg.samples ? seg.samples.length : 0));
      finishSegment(seg.samples, st);
      inSpeech = false; speechLen = 0;
    }
    /* knob only: close a segment that has grown past the cap, so the partial re-decode
       never runs on a segment older than the cap */
    if (LIVE_CAP_SAMPLES && inSpeech && speechLen >= LIVE_CAP_SAMPLES) {
      segCloseReason = 'cap'; segCloseSilWins = vadSilenceRun;
      finishSegment(speechBuf.subarray(0, speechLen));
      inSpeech = false; speechLen = 0;
    }
    // first partial of an utterance lands at 200ms of speech; steady-state
    // partials keep the 300ms floor (fewer, more accurate re-decodes)
    const partialFloor = lastPartialAt === 0 ? 3200 : 4800;
    /* Growth gate: a partial re-decodes the WHOLE segment from its start, so at realtime feeding
       the same audio is decoded over and over (measured 2026-12-14: 6.45 decoded seconds per audio
       second on 1526, 31 decode calls). Requiring new audio before re-decoding cuts that; default
       0 keeps the shipped behaviour. */
    const growth = HARNESS.partialgrowth * 16000;
    /* MEASUREMENT (2026-12-17): the preview published nothing on a real clip while every VAD knob said
       speech was present. Say which term of the gate refused, so "the preview is silent" becomes a
       named cause rather than a deduction. */
    if (HARNESS.phase) post('pgate', {in_speech: inSpeech, speech_s: Math.round(speechLen / 160) / 100,
      floor_s: partialFloor / 16000, since_last_ms: Math.round(performance.now() - lastPartialAt),
      grown_s: Math.round((speechLen - lastPartialLen) / 160) / 100, growth_s: growth / 16000,
      mode: PREVIEW_MODE || 'window', window_s: LIVE_WINDOW_S});
    if (!retryCollect && inSpeech && speechLen > partialFloor && performance.now() - lastPartialAt > 400 && (speechLen - lastPartialLen >= growth)) {
      lastPartialLen = speechLen;
      lastPartialAt = performance.now();
      if (PREVIEW_MODE === 'replace') {
        /* Cheap pre-check before the model sees the window (2026-12-17): if the newest stride carries
           no speech energy relative to the window's own peak, the person is in a pause and the decode
           cannot change - skip it. Knob-only until measured, because on continuous speech it can save
           nothing and a cost fix that alters the caption would not be a cost fix. */
        if (HARNESS.previewskip) {
          const strideN = Math.max(1, Math.round(HARNESS.partialgrowth * 16000));
          const winFrom = Math.max(0, speechLen - LIVE_WINDOW_SAMPLES);
          let pkAll = 0, pkNew = 0;
          for (let i = winFrom; i < speechLen; i++) { const a = speechBuf[i] < 0 ? -speechBuf[i] : speechBuf[i]; if (a > pkAll) pkAll = a; }
          const newFrom = Math.max(winFrom, speechLen - strideN);
          for (let i = newFrom; i < speechLen; i++) { const a = speechBuf[i] < 0 ? -speechBuf[i] : speechBuf[i]; if (a > pkNew) pkNew = a; }
          if (pkAll > 0 && pkNew < pkAll * 0.02) {
            liveTiming.audioMs = captureLen / 16;
            if (HARNESS.phase) post('pdec', {mode: 'replace', skipped: true, pk_all: Math.round(pkAll * 1e4) / 1e4, pk_new: Math.round(pkNew * 1e4) / 1e4});
            return;
          }
        }
        const winFrom2 = LIVE_WINDOW_SAMPLES && speechLen > LIVE_WINDOW_SAMPLES ? speechLen - LIVE_WINDOW_SAMPLES : 0;
        const pcm = speechBuf.subarray(winFrom2, speechLen);
        WORK.inflight = (WORK.inflight || 0) + 1;
        WORK.maxInflight = Math.max(WORK.maxInflight || 0, WORK.inflight);
        const seq = (WORK.decodeSeq = (WORK.decodeSeq || 0) + 1);
        const gap = WORK.lastDecodeEnd ? Math.round(Date.now() - WORK.lastDecodeEnd) : null;
        const t0 = performance.now();
        const text = asrDecode(pcm);
        WORK.inflight--;
        WORK.lastDecodeEnd = Date.now();
        liveTiming.decodeMs += performance.now() - t0;
        liveTiming.audioMs = captureLen / 16;
        const fresh = String(text || '').split(/\s+/).filter(Boolean);
        const prev = previewPrevFresh;
        let agree = 0;
        if (prev.length && fresh.length) {
          const lim = Math.min(prev.length, fresh.length);
          for (let kk = lim; kk > 0; kk--) { if (previewRangeEq(prev, prev.length - kk, fresh, 0, kk)) { agree = kk; break; } }
        }
        previewPrevFresh = fresh;
        /* Confirmation for the FIRST publish too (2026-12-17). "First decode of a segment always
           publishes" was the last append-only remnant in this design: it showed an unconfirmed 2 s
           decode, which is exactly what the window sweep measured to be wrong ("Oh, someone." for
           "When you call someone"). Requiring agreement costs one stride and removes the wrong
           opening. A caption that is briefly absent is honest; one that opens with a guess is not. */
        const first = previewReplaceCount === 0;
        if (fresh.length && agree >= 2) {
          previewReplaceCount++;
          liveProduced = true;
          /* confirmed_words: how much of this line the previous decode also produced. The page shows
             that prefix in the reading style and the rest lighter with a trailing ellipsis, so the
             reader can see which part is still moving. A self-confirmation scheme cannot detect a
             systematic error, so the honest signal is "this part is not settled yet", not "this is
             right" (2026-12-17). */
          post('partial', { text: collapseRepeats(fresh.join(' ')), provisional: true, confirmed: agree, confirmed_words: agree, seg: segNo + 1 });
        }
        if (HARNESS.phase) {
          /* The exact audio the decoder was handed, hashed (2026-12-17). Two runs of the same clip
             produced different text on identical settings; the model is deterministic given its
             input, so either the input differs (a buffer race) or the runtime is not deterministic.
             An index range is not enough - the same range can hold different samples - so the samples
             are hashed and the hash travels with the words. */
          let hh = 2166136261 >>> 0;
          for (let i = winFrom2; i < speechLen; i++) {
            const q = Math.round(Math.max(-1, Math.min(1, speechBuf[i])) * 32767) | 0;
            hh ^= (q & 0xffff); hh = Math.imul(hh, 16777619) >>> 0;
            hh ^= ((q >> 16) & 0xffff); hh = Math.imul(hh, 16777619) >>> 0;
          }
          post('pwin', {seq, gap, max_inflight: WORK.maxInflight, rate_ratio: WORK.takeStartWall ? Math.round(captureLen / Math.max(0.001, (Date.now() - WORK.takeStartWall) / 1000)) : null,
            onset_win: segOnsetWin, onset_sample: segOnsetWin * 512,
            fed_at_onset: (segOnsetWin + 1) * 512, capture_len_at_onset: segOnsetCaptureLen, vad_wins: vadWinCount, from: winFrom2, to: speechLen, len: speechLen - winFrom2, h: hh, words: fresh.length,
            agree, text: collapseRepeats(fresh.join(' ')).slice(0, 60)});
        }
      } else if (PREVIEW_MODE === 'splice' || PREVIEW_MODE === 'both') {
        const from = Math.max(0, previewPrefixLen - PREVIEW_OVERLAP);
        const tail = speechBuf.subarray(from, Math.min(speechLen, from + PREVIEW_TAIL + PREVIEW_OVERLAP));
        const t0 = performance.now();
        const tailText = asrDecode(tail);
        liveTiming.decodeMs += performance.now() - t0;
        const spliced = mergePreview(previewPrefix, tailText);
        if (PREVIEW_MODE === 'both') {
          const t1 = performance.now();
          const whole = asrDecode(speechBuf.subarray(0, speechLen));
          liveTiming.decodeMs += performance.now() - t1;
          post('preview-debug', { whole, spliced, seg: segSeq, len: speechLen });
        }
        previewPrefix = spliced; previewPrefixLen = speechLen;
        liveTiming.audioMs = captureLen / 16;
        if (spliced) post('partial', { text: spliced, seg: segNo + 1 });
      } else {
        const pcm = LIVE_WINDOW_SAMPLES && speechLen > LIVE_WINDOW_SAMPLES
          ? speechBuf.subarray(speechLen - LIVE_WINDOW_SAMPLES, speechLen)
          : speechBuf.subarray(0, speechLen);
        const t0 = performance.now();
        const text = asrDecode(pcm);
        liveTiming.decodeMs += performance.now() - t0;
        liveTiming.audioMs = captureLen / 16;
        if (HARNESS.phase) { const shownDbg = text ? appendOnlyPreview(text) : '';
          post('pdec', {chars: text.length, text: text.slice(0, 90), shown: shownDbg.length, shown_text: shownDbg.slice(0, 90)});
          if (shownDbg) { liveProduced = true; post('partial', { text: shownDbg, seg: segNo + 1 }); } }
        else if (text) { const shown = appendOnlyPreview(text); if (shown) { liveProduced = true; post('partial', { text: shown, seg: segNo + 1 }); } }
      }
    }
  }
}

const liveSegRows = [];
const PREROLL_SAMPLES = Math.round(HARNESS.preroll * 16000);
let lastSegEnd = NaN;   // absolute sample index where the previous segment ended
/* TRUNCATION DETECTOR (2026-12-18, main's order). The retry gate divides words by DETECTED speech, so a
   decode that stops while the VAD keeps detecting reads as a normal or high rate and is invisible to it -
   measured on clip 1629, truncated at 1.23 words per detected speech second against a 1.2 floor. The signal
   that names the failure instead of inferring it is positional: the audio position the last decoded segment
   reached, against the position the VAD last detected speech at. A decode that ends materially before the
   speech does has stopped early, whatever its word rate says. Both are in samples, from the same counter. */
let vadSpeechEndSamples = 0;
/* COVERAGE, NOT ENDPOINTS (2026-12-18, main's order). The endpoint detector can only see loss at the tail -
   clip 1551 lost 9 of 19 words with a 0.99 s positional shortfall because its loss was mid-take. Coverage is
   the whole-set property instead: the share of the VAD's detected speech that the decoded segments actually
   span, wherever they fall. Every segment's [start,end) is kept here so the page can compute it. */
let segSpans = [];
/* Copy a range of the captured audio by absolute sample index. captureChunks holds the whole
   session, so this is what lets a segment be prefixed with the audio that preceded its onset. */
function captureRange(from, len) {
  const out = new Float32Array(Math.max(0, len));
  let pos = 0, o = 0;
  for (const c of captureChunks) {
    const cEnd = pos + c.length;
    if (cEnd > from && o < out.length) {
      const s = Math.max(0, from - pos);
      const e = Math.min(c.length, from + out.length - pos);
      if (e > s) { out.set(c.subarray(s, e), o); o += e - s; }
    }
    pos = cEnd;
    if (o >= out.length) break;
  }
  return out.subarray(0, o);
}
/* Bounded decode: the recogniser returns NOTHING above ~9.25 s and throws an uncaught C++ exception,
   so a segment longer than the ceiling is cut into EQUAL pieces that each fit and the pieces are
   joined. Equal pieces, not fixed 8 s plus a remainder: a short remainder is where the quarters
   experiment lost words. This is the mitigation the live-stop fallback has carried since
   2026-12-14, applied where segments are actually decoded - the fallback only runs when the whole
   session produced no final, so a session that lost one long segment kept its other segments and
   never reached it. Measured 2026-12-14: 1583's 12.21 s segment decoded to nothing on the live path
   and to the reference's first 12.6 s near verbatim as two 6.1 s halves. */
/* Digit-rate guard. A phone number the engine RECITED rather than heard is fluent, real and
   dialable, and nothing in the wording shows it: measured 2026-12-15, "7654321098" came back as
   "1-800-439-5732", which is KPFA's published donation line - memorised, not guessed.
   Measured over 30 spoken numbers: the recited outputs ran at 9.06 and 9.28 digits per second of
   segment audio and a decoder loop at 14.37, while every other clip was at or below 3.89, so a
   threshold of 6 fires on the three unsupported outputs and on none of the 27 correct ones.
   THIS IS NOT VERIFICATION. A single clean recitation of ten digits in a 2 s segment is 5 digits
   per second and passes, so a number that passes is "not obviously unsupported", never "verified".
   Nothing is shown for a passing number on purpose: a marker on every number trains the person to
   ignore the one that matters. */
const DIGITS_OF = (() => {
  const W = {zero:'0',oh:'0',one:'1',two:'2',three:'3',four:'4',five:'5',six:'6',seven:'7',eight:'8',nine:'9'};
  return text => {
    const toks = String(text || '').toLowerCase().match(/[a-z]+|\d+/g) || [];
    let out = '';
    for (const tk of toks) { if (/^\d+$/.test(tk)) out += tk; else if (tk in W) out += W[tk]; }
    return out;
  };
})();
/* A segment whose digits CHANGE when 30 ms is trimmed off each end is a segment where the digits did
   not come from the acoustics. Marker only, never a reject: the false-positive rate on real recorded
   speech is unmeasured (30 synthesised clips, tiny model, file path), and the one false positive
   observed is on the format the engine handles best. */
/* FOURTH NET: format, not confidence. Length, leading digit and the country/area rules for the
   locale. It cannot see a mid-number substitution, so it is not a general answer - but it is aimed
   at the class the other three are blind to (a one-digit error that leaves a stable, human-rate,
   unknown string), and it needs no build change.
   India: a mobile is 10 digits starting 6-9; a landline is 0 + area code (first digit 1-5) + number,
   11 digits; with the country code, 91 + a 10-digit mobile. Anything else is not a phone number
   this engine can have heard. */
const PHONE_FORMAT = (() => {
  const base = s => {
    if (/^91[6-9]\d{9}$/.test(s)) return true;              // country code + mobile
    if (/^[6-9]\d{9}$/.test(s)) return true;                // mobile
    if (/^0[1-5]\d{9}$/.test(s)) return true;               // landline with trunk 0
    if (/^(1800|1860)\d{6,7}$/.test(s)) return true;         // toll-free
    return false;
  };
  return s => {
    if (base(s)) return true;
    /* A leading 00 is an international prefix: the number is outside this locale, which is not the
       same as invalid. Not flagging it is the point - the net's job is to recognise a shape it
       knows, not to judge a number from somewhere else. */
    if (/^00/.test(s) && s.length > 10) return true;
    /* Digits beyond a valid base are an EXTENSION, not a violation. Measured 2026-12-15: these three
       extensions take the adversarial false-positive rate from 3 of 6 to 0 of 6 and change nothing
       the net catches, because no wrong number in the corpus depends on the shapes being absent. */
    for (let k = 1; k <= 4; k++) {
      if (s.length - k >= 7 && base(s.slice(0, s.length - k))) return true;
    }
    return false;
  };
})();
function formatGuard(text) {
  const ds = DIGITS_OF(text);
  if (ds.length < 7) return null;
  if (PHONE_FORMAT(ds)) return null;
  return {digits: ds.length, shape: 'format', head: ds.slice(0, 2)};
}

const STABILITY_TRIM = 480;   // 30 ms at 16 kHz
function stabilityGuard(text, pcm, rawSamples, startIdx) {
  const ds = DIGITS_OF(text);
  if (ds.length < 7 || !pcm) return null;
  const shift = Math.round(HARNESS.stabshift * 16);
  let pert = null;
  if (shift > 0 && rawSamples && Number.isFinite(startIdx)) {
    /* boundary moved, same length: the live path's own way of cutting, shifted by stabshift ms */
    const moved = captureRange(Math.floor(startIdx) + shift, rawSamples.length);
    if (moved && moved.length === rawSamples.length) pert = moved;
  }
  if (!pert) {
    if (pcm.length <= STABILITY_TRIM * 2 + 3200) return null;
    pert = pcm.subarray(STABILITY_TRIM, pcm.length - STABILITY_TRIM);
  }
  let alt;
  try { alt = DIGITS_OF(asrDecode(pert)); }
  catch (e) { lastDecodeError = null; return null; }
  lastDecodeError = null;
  if (alt === ds) return null;
  return {digits: ds.length, shape: 'unstable', alt_digits: alt.length, shift_ms: HARNESS.stabshift,
    digits_per_s: Math.round((ds.length / (pcm.length / 16000)) * 100) / 100};
}

const DIGIT_RATE_MAX = 6;
/* SECOND NET, and it is a NET, NOT A FIX. The strings this engine has been OBSERVED to recite.
   1-800-439-5732 is KPFA's published fund-drive line; the output has also produced its vanity
   spelling "1-800-HEY-KP", which is the proof that the mechanism is retrieval of memorised copy
   rather than a number prior. A denylist covers only what is known and must never be described as
   a fix for recitation - it is a net under a known failure while the real fix waits on a build
   that can produce per-token probabilities. */
const MEMORISED_DIGITS = ['18004395732'];
const MEMORISED_VANITY = /\bhey[\s-]?k/i;
function digitGuard(text, audioS) {
  const s = String(text || '').replace(/\D/g, '');
  if (s.length < 7 || !audioS) return null;
  const rate = s.length / audioS;
  const seen = MEMORISED_DIGITS.find(d => s.includes(d)) || (MEMORISED_VANITY.test(String(text)) ? 'vanity' : null);
  if (seen) return {digits: s.length, digits_per_s: Math.round(rate * 100) / 100, shape: 'memorised', match: seen};
  if (rate <= DIGIT_RATE_MAX) return null;
  /* Two shapes, and they deserve different words: a repeated block or a long run of one digit is a
     BROKEN transcript (48 digits from a 10-digit number), not a wrong number. */
  let loop = /(\d)\1{5,}/.test(s);
  for (let q = 1; !loop && q * 2 <= s.length; q++) {
    if (s.slice(0, q).repeat(Math.ceil(s.length / q)).slice(0, s.length) === s) loop = true;
  }
  return {digits: s.length, digits_per_s: Math.round(rate * 100) / 100, shape: loop ? 'loop' : 'recited'};
}

const SEG_DECODE_MAX = Math.round(HARNESS.segdecodemax * 16000);

/* Resident-memory probe: the wasm heap is pre-allocated, so heap_mb is a constant and says
   nothing about a second model. What a second model actually costs is bytes held in the wasm
   filesystem plus whatever the JS heap has grown to, sampled when both branches are live. */
function memProbe() {
  let fsBytes = 0, files = 0;
  try {
    const walk = (node) => {
      if (!node) return;
      if (node.contents && node.contents.length !== undefined) { fsBytes += node.contents.length; files++; }
      if (node.contents && typeof node.contents === 'object' && !node.contents.length) for (const k in node.contents) walk(node.contents[k]);
    };
    walk(asrModule && asrModule.FS && asrModule.FS.root);
  } catch (e) { fsBytes = -1; }
  const js = (typeof performance !== 'undefined' && performance.memory && performance.memory.usedJSHeapSize) ? Math.round(performance.memory.usedJSHeapSize / 1048576 * 10) / 10 : null;
  return {fs_mb: fsBytes >= 0 ? Math.round(fsBytes / 1048576 * 10) / 10 : null, fs_files: files, js_heap_mb: js};
}

/* Split a long buffer at the quietest point near the nominal boundary instead of at a fixed
   sample count. A fixed split lands mid-phrase and the recogniser invents a plausible word at the
   start of the next piece (measured 2026-12-16 on clip 1595: "Bible" and "Ivy" appear only when
   the buffer is split at 5.01 s, and never on the same audio decoded whole). The split point
   moves at most `slack` samples either way, so the pieces stay under the decode ceiling. */
function quietSplit(pcm, nominal, slack) {
  const win = 320;            // 20 ms
  const lo = Math.max(win, nominal - slack);
  const hi = Math.min(pcm.length - win, nominal + slack);
  if (hi <= lo) return nominal;
  let best = nominal, bestE = Infinity;
  for (let o = lo; o <= hi; o += win) {
    let e = 0;
    for (let i = o; i < o + win; i++) e += pcm[i] * pcm[i];
    if (e < bestE) { bestE = e; best = o + (win >> 1); }
  }
  return best;
}

function decodeBounded(pcm) {
  if (!SEG_DECODE_MAX || pcm.length <= SEG_DECODE_MAX) return asrDecode(pcm);
  const n = Math.ceil(pcm.length / SEG_DECODE_MAX);
  const per = Math.ceil(pcm.length / n);
  const parts = [];
  let threw = 0, start = 0;
  for (let k = 0; k < n; k++) {
    let end = (k === n - 1) ? pcm.length : Math.min(pcm.length, start + per);
    if (k < n - 1) end = quietSplit(pcm, end, 8000);   // search +/- 0.5 s for the quietest point
    if (end <= start) end = Math.min(pcm.length, start + per);
    let piece = pcm.subarray(start, end);
    /* a piece that starts mid-phrase makes the recogniser invent a word at its first frames
       (measured 2026-12-16: "Bible" / "Ivy" on clip 1595). 0.3 s of digital silence in front
       gives the decoder a clean onset. */
    if (start > 0) {
      const pad = new Float32Array(4800);
      const joined2 = new Float32Array(pad.length + piece.length);
      joined2.set(pad, 0); joined2.set(piece, pad.length);
      piece = joined2;
    }
    let t = asrDecode(piece);
    if (lastDecodeError) { threw++; lastDecodeError = null; }
    /* Trailing-word gate (HARNESS.tailgate): whisper appends a word nobody said at the end of a segment -
       "You" on two of four clean bench clips, "♪♪♪" on the two-speaker fixture. The engine cannot see
       whisper's no_speech_prob (sherpa-onnx's result exposes text, not that field), so the test is
       behavioural: decode the same audio without its last 0.6 s; if that text is the SAME WORDS in the same
       order minus exactly one trailing word, the trailing word is unsupported by the audio and is dropped.
       Costs one extra decode per piece, measured and reported. */
    if (HARNESS.tailgate && t) {
      const cut = piece.length - 9600;
      if (cut > 1600) {
        try {
          const short = (asrDecode(piece.subarray(0, cut)) || '').trim();
          const tw = t.trim().split(/\s+/).filter(Boolean);
          const sw = short.split(/\s+/).filter(Boolean);
          const k = w => w.toLowerCase().replace(/[^a-z0-9']/g, '');
          const oneFewer = sw.length === tw.length - 1 && sw.every((w, i) => k(w) === k(tw[i]));
          /* mode 2: the piece decodes to a fragment and its last 0.6 s decodes to NOTHING - the audio under
             the fragment carries no words, which is the shape of a segment made of trailing near-silence. */
          const emptyTail = sw.length === 0 && tw.length <= 2;
          if (oneFewer || (HARNESS.tailgate >= 2 && emptyTail)) {
            post('tailgate', {dropped: oneFewer ? tw[tw.length - 1] : tw.join(' '), kept_words: sw.length, mode: oneFewer ? 1 : 2});
            t = short;
          }
        } catch (e) { /* a failed gate leaves the text as decoded */ }
      }
    }
    if (t) parts.push(t);
    start = end;
  }
  let joined = parts.join(' ').trim();
  if (HARNESS.annotstrip && joined) {
    const sr = stripAnnotations(joined);
    if (sr.removed.length) { post('annot-strip', {where: 'decodeBounded', removed: sr.removed, n: sr.removed.length, vocab: ANNOT_VOCAB_VERSION}); joined = sr.text; }
  }
  post('seg-split', {pieces: n, per_s: Math.round(per / 160) / 100, audio_s: Math.round(pcm.length / 160) / 100,
    pieces_with_text: parts.length, threw, chars: joined.length,
    /* the per-piece text, so a stitch-side filter can be designed on what the pieces actually
       said at the boundary rather than on the joined transcript (2026-12-16). */
    pieces_text: parts.slice()});
  return joined;
}

function finishSegment(samples, startIdx) {
  if (HARNESS.phase) post('phase', {name: 'endpoint', at: Date.now(), samples: samples ? samples.length : 0});
  previewPrefix = ''; previewPrefixLen = 0;
  previewShownWords = [];
  previewPrevFresh = [];
  const mySeg = ++segNo;   // counts segments that produce no text too, so a caller can group partials
  if (!samples || samples.length < 3200) {
    if (HARNESS.livedump) liveSegRows.push({i: mySeg, len_s: samples ? Math.round(samples.length) / 16000 : 0, text: null, dropped: 'shorter than 0.2 s'});
    return;
  }
  /* A segment whose RAW audio is digital silence cannot be speech, whatever the VAD's normalised view
     said. Measured 2026-12-17: with the VAD input normalised, a clip of a loud passage followed by 6 s of
     digital silence returned an invented sentence for the silence (137 chars against 105 with the
     normalisation off, same build). The guard reads the untouched capture, so no gain upstream can make
     it lie, and it is deliberately conservative: -80 dBFS, which digital silence and nothing else reaches. */
  if (samples && Number.isFinite(startIdx) && startIdx >= 0) {
    const raw = captureRange(startIdx, samples.length);
    if (!raw || !raw.length || startIdx >= captureLen) {
      /* The VAD can hand back a segment whose start lies past the audio that was actually captured
         (measured 2026-12-17: start 17.126 s on a 16.34 s clip). There is no raw audio under it, so
         nothing can be verified about it and it is exactly where an invented sentence came from. */
      if (HARNESS.livedump) liveSegRows.push({i: mySeg, len_s: Math.round(samples.length) / 16000, text: null, dropped: 'segment start beyond captured audio'});
      return;
    }
    let rawPeak = 0;
    for (let i = 0; i < raw.length; i++) { const a = raw[i] < 0 ? -raw[i] : raw[i]; if (a > rawPeak) rawPeak = a; }
    if (rawPeak < 1e-4) {
      if (HARNESS.livedump) liveSegRows.push({i: mySeg, len_s: Math.round(raw.length) / 16000, text: null, dropped: 'raw peak below -80 dBFS (silence)'});
      return;
    }
  }
  /* TRIM TRAILING SILENCE before the decode (HARNESS.tailsilence, default on). Measured 2026-12-17: a
     segment that ends in silence makes the decoder invent words for it - the same defect the file path
     fixed with its final-chunk rule. Floor: 30 dB below the segment's own peak, with an absolute floor of
     -60 dBFS, and 150 ms of margin kept past the last frame that clears it, so real room tone (the quiet
     parts of the 25 real clips sit between -86 and -42 dBFS) is trimmed while a decaying word is not. */
  /* pcm has no other declaration in this function; it used to be created only by the preroll branch
     below, which made every read of it a ReferenceError. Declare it here from the segment's own samples. */
  let pcm = samples;
  if (HARNESS.tailsilence && pcm && pcm.length > 3200) {
    let pk = 0;
    for (let i = 0; i < pcm.length; i++) { const a = pcm[i] < 0 ? -pcm[i] : pcm[i]; if (a > pk) pk = a; }
    const floor = Math.max(pk * 0.0316, 0.001);
    const FR = 1600;
    let lastLoudEnd = 0;
    for (let o = 0; o + FR <= pcm.length; o += FR) {
      let acc = 0;
      for (let k = 0; k < FR; k++) acc += pcm[o + k] * pcm[o + k];
      if (Math.sqrt(acc / FR) >= floor) lastLoudEnd = o + FR;
    }
    const end = Math.min(pcm.length, lastLoudEnd + 2400);
    if (end > 1600 && end < pcm.length) { pcm = pcm.subarray(0, end); samples = pcm; }
  }
  if (HARNESS.segdump && pcm && pcm.length) {
    const n = pcm.length, i16 = new Int16Array(n);
    for (let k = 0; k < n; k++) { const v = Math.round(pcm[k] * 32767); i16[k] = v > 32767 ? 32767 : (v < -32768 ? -32768 : v); }
    const u8 = new Uint8Array(i16.buffer); let bin = '';
    for (let k = 0; k < u8.length; k += 8192) bin += String.fromCharCode.apply(null, u8.subarray(k, k + 8192));
    post('seg-audio', { i: mySeg, n, start_s: Number.isFinite(startIdx) ? Math.round(startIdx) / 16000 : null, b64: btoa(bin) });
  }
  if (PREROLL_SAMPLES > 0 && Number.isFinite(startIdx) && startIdx > 0) {
    let want = Math.min(PREROLL_SAMPLES, Math.floor(startIdx));
    if (HARNESS.prerollauto) {
      const gap = Number.isFinite(lastSegEnd) ? Math.max(0, Math.floor(startIdx) - lastSegEnd) : Math.floor(startIdx);
      want = Math.min(want, gap);
    }
    /* Three fillings: the real preceding audio, hard zeros, and zeros plus a 10 ms raised-cosine
       fade-in on the segment's first samples. The third arm exists to separate "zero samples are
       harmful" from "a step discontinuity at the join is harmful": it keeps the zeros but removes
       the step. */
    let pre;
    if (HARNESS.prerollpad === 'silence' || HARNESS.prerollpad === 'fade') pre = new Float32Array(want);
    else pre = captureRange(startIdx - want, want);
    if (pre.length) {
      const joined = new Float32Array(pre.length + samples.length);
      joined.set(pre, 0); joined.set(samples, pre.length);
      if (HARNESS.prerollpad === 'fade') {
        const ramp = Math.min(Math.round(0.01 * 16000), samples.length);
        for (let k = 0; k < ramp; k++) joined[pre.length + k] *= 0.5 - 0.5 * Math.cos(Math.PI * (k + 1) / ramp);
      }
      pcm = joined;
    }
  }
  segGuardFires = 0;
  if (HARNESS.segnorm > 0 && pcm.length) {
    let peak = 0;
    for (let i = 0; i < pcm.length; i++) { const a = pcm[i] < 0 ? -pcm[i] : pcm[i]; if (a > peak) peak = a; }
    const target = Math.pow(10, HARNESS.segnorm / 20);
    if (peak > 1e-9) {
      const g = target / peak;
      const out = new Float32Array(pcm.length);
      for (let i = 0; i < pcm.length; i++) out[i] = Math.max(-1, Math.min(1, pcm[i] * g));
      post('seg-norm', { from_db: Math.round(20 * Math.log10(peak) * 10) / 10, to_db: HARNESS.segnorm, gain: Math.round(g * 100) / 100 });
      pcm = out;
    }
  }
  if (HARNESS.segdither > 0 && pcm.length) {
    /* Real recordings never contain digital zero: trailing silence is the noise floor. Padding with
       exact zeros hands the decoder a perfectly constant feature stream and a discontinuity at the
       join, which is an input it would not see in training. Pad with noise matched to this
       segment's own quietest decile instead. */
    const FR = 400, levels = [];
    for (let o = 0; o + FR <= pcm.length; o += FR) {
      let e = 0;
      for (let i = 0; i < FR; i++) e += pcm[o + i] * pcm[o + i];
      levels.push(Math.sqrt(e / FR));
    }
    levels.sort((a, b) => a - b);
    const floor = levels.length ? Math.max(levels[Math.floor(levels.length * 0.1)], 1e-5) : 1e-5;
    const pad = Math.round(HARNESS.segdither * 16000);
    const out = new Float32Array(pcm.length + pad);
    out.set(pcm, 0);
    let seed = 12345;
    for (let i = 0; i < pad; i++) {
      seed = (seed * 1103515245 + 12345) & 0x7fffffff;
      const u = (seed / 0x7fffffff) * 2 - 1;
      out[pcm.length + i] = u * floor * 1.732;   // uniform scaled to the measured RMS
    }
    post('seg-dither', { floor_db: Math.round(20 * Math.log10(floor) * 10) / 10, seconds: HARNESS.segdither });
    pcm = out;
  }
  if (HARNESS.segpad > 0) {
    const pad = Math.round(HARNESS.segpad * 16000);
    const out = new Float32Array(pcm.length + pad);
    out.set(pcm, 0);
    pcm = out;
  }
  if (HARNESS.trimtail && pcm.length > 16000) {
    /* The looping clips share a long trailing silence (1573: 2.0 s; 1557: 9.2 s of a 10.68 s clip)
       and a very low level (peaks -47.7 and -53.3 dBFS). A decode that runs past the end of speech
       is a classic way to lose the end-of-sequence and loop, so trim the tail to the last frame
       above -60 dBFS plus 0.2 s. */
    /* trimtail=1 cuts at an ABSOLUTE -60 dBFS, which for a clip whose peak is -47.7 is above the
       speech itself: it trims the body, not the tail. trimtail=2 sets the threshold relative to
       this segment's own peak (peak - 27 dB), so the rule has a physical meaning and behaves the
       same for a loud clip and a quiet one. */
    const FR = 400;
    let peak = 0;
    for (let i = 0; i < pcm.length; i++) { const a = pcm[i] < 0 ? -pcm[i] : pcm[i]; if (a > peak) peak = a; }
    const peakDb = 20 * Math.log10(Math.max(peak, 1e-9));
    const thr = HARNESS.trimtail >= 2 ? peakDb - 27 : -60;
    let end = pcm.length;
    for (let o = pcm.length - FR; o >= 0; o -= FR) {
      let e = 0;
      for (let i = 0; i < FR; i++) e += pcm[o + i] * pcm[o + i];
      if (20 * Math.log10(Math.max(Math.sqrt(e / FR), 1e-9)) > thr) { end = Math.min(pcm.length, o + FR + 3200); break; }
      end = o;
    }
    if (end < pcm.length) pcm = pcm.subarray(0, end);
  }
  if (useDenoise && denoiser) pcm = denoiseOrRaw(pcm);
  if (HARNESS.phase) post('phase', {name: 'decode-start', at: Date.now(), samples: pcm.length});
  const t0 = performance.now();
  const text = decodeBounded(pcm);
  liveTiming.decodeMs += performance.now() - t0;
  /* SHIFT AGREEMENT (measurement, 2026-12-18): decode the same segment from 200 ms further in and ask
     how many of the first decode's words survive. Speech is anchored to the signal and survives a small
     shift; words the decoder invented are anchored to nothing. Reported per segment, never shown. */
  if (HARNESS.shiftagree && text && pcm.length > 8000) {
    try {
      const sT0 = performance.now();
      const shifted = (decodeBounded(pcm.subarray(3200)) || '').trim();
      const shiftMs = Math.round(performance.now() - sT0);
      const words = (x) => String(x).toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, ' ').split(/\s+/).filter(Boolean);
      const A = words(text), B = new Set(words(shifted));
      let hit = 0; for (const w of A) if (B.has(w)) hit++;
      post('shift-agree', { words: A.length, shifted_words: B.size, agree: A.length ? Math.round(hit / A.length * 1000) / 1000 : null, seg_s: Math.round(pcm.length / 160) / 100, shift_ms: shiftMs });
    } catch (e) { post('shift-agree', { error: String((e && e.message) || e).slice(0, 120) }); }
  }
  if (HARNESS.phase) post('phase', {name: 'decode-end', at: Date.now(), text_len: (text||'').length});
  /* QUALITY TRIGGER probe: the retry policy only fires on mechanical failure (a loop or an abort),
     so a quietly wrong transcript never triggers anything - 1548 produced WER 40% on the plain path
     with ratio 1.32, the cheapest and worst row in the work table. Re-decode the segment in halves
     and report word agreement: disagreement is a cheap, decoder-internal signal that the transcript
     is not trustworthy, without needing a confidence API the engine does not expose. */
  if (HARNESS.qualitycheck && text && pcm.length >= 16000) {
    const mid = Math.floor(pcm.length / 2);
    const a = asrDecode(pcm.subarray(0, mid)) || '';
    const b = asrDecode(pcm.subarray(mid)) || '';
    const norm = (t) => String(t).toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, ' ').split(/\s+/).filter(Boolean);
    const A = new Set(norm(text)), B = new Set(norm(a + ' ' + b));
    let inter = 0; for (const w of A) if (B.has(w)) inter++;
    post('quality-flag', { words: A.size, half_words: B.size, overlap: A.size ? Math.round(inter / A.size * 1000) / 1000 : null });
  }
  /* The audio AT the close: RMS and peak of the segment's last 200 ms, against the segment's own body
     level. A close on a breath or a click shows up here as a tail far below the body. */
  let tailDb = null, bodyDb = null, tailPkDb = null;
  if (samples && samples.length) {
    const tail = samples.subarray(Math.max(0, samples.length - 3200));
    let e = 0, pk = 0;
    for (let i = 0; i < tail.length; i++) { const a = tail[i] < 0 ? -tail[i] : tail[i]; if (a > pk) pk = a; e += tail[i] * tail[i]; }
    tailDb = Math.round(20 * Math.log10(Math.max(Math.sqrt(e / Math.max(1, tail.length)), 1e-9)) * 10) / 10;
    tailPkDb = Math.round(20 * Math.log10(Math.max(pk, 1e-9)) * 10) / 10;
    let be = 0;
    for (let i = 0; i < samples.length; i++) be += samples[i] * samples[i];
    bodyDb = Math.round(20 * Math.log10(Math.max(Math.sqrt(be / samples.length), 1e-9)) * 10) / 10;
  }
  if (HARNESS.livedump) liveSegRows.push({i: mySeg, len_s: Math.round(pcm.length) / 16000, seg_s: Math.round(samples.length) / 16000, preroll_s: Math.round((pcm.length - samples.length)) / 16000, start_s: Number.isFinite(startIdx) ? Math.round(startIdx) / 16000 : null, close: segCloseReason, sil_wins: segCloseSilWins, body_db: bodyDb, tail_db: tailDb, tail_pk_db: tailPkDb, text: text || null, dropped: text ? null : 'decoded to nothing'});
  if (!text) return;
  lastSegEnd = Number.isFinite(startIdx) ? Math.floor(startIdx) + samples.length : NaN;
  try { segSpans.push([Math.floor(Number.isFinite(startIdx) ? startIdx : 0), Math.floor((Number.isFinite(startIdx) ? startIdx : 0) + samples.length)]); } catch (e) {}
  const segId = ++segSeq;
  liveProduced = true;
  finalSeen = true;
  const segGuard = digitGuard(text, pcm.length / 16000)
    || (HARNESS.formatloc === 'in' ? formatGuard(text) : null)
    || (HARNESS.stability ? stabilityGuard(text, pcm, samples, startIdx) : null);
  post('final', { text, t: captureLen / 16000, segId, seg: mySeg, digit_guard: segGuard });
  if (refineWanted && !retryCollect) {
    refineQueue.push({ segId, samples: pcm.slice() });  // pcm may view speechBuf: own it
    pumpRefine();
  }
}

function liveStop() {
  if (vad) {
    vad.flush();
    while (!vad.isEmpty()) {
      const seg = vad.front(); vad.pop();
      segCloseReason = 'flush'; segCloseSilWins = vadSilenceRun;
      const st = Number.isFinite(seg.start) ? seg.start : Math.max(0, captureLen - (seg.samples ? seg.samples.length : 0));
      finishSegment(seg.samples, st);
    }
    vad.reset();
  }
  inSpeech = false; speechLen = 0; livePending = []; livePendingLen = 0;
  const audio = concat(captureChunks, captureLen);
  const timing = { decodeMs: Math.round(liveTiming.decodeMs), audioMs: Math.round(liveTiming.audioMs) };
  captureChunks = []; captureLen = 0; liveTiming = { decodeMs: 0, audioMs: 0 };
  liveActive = false;
  liveVadPeak = 0;
  if (HARNESS.livedump) { post('live-segs', { segs: liveSegRows.slice(), audio_s: Math.round(audio.length) / 16000 }); liveSegRows.length = 0; }
  return { audio, timing };
}

/* ---- messages ---- */
const __handler = async (ev) => {
  const m = ev.data;
  try {
    switch (m.type) {
      case 'init': {
        if (m.assets) for (const k in m.assets) __BYTES[k] = m.assets[k];
        // ASR and VAD compile in parallel; the denoiser (a third 12MB wasm)
        // warms in the background so it never gates ready (H2)
        // Wait for both branches before reporting failure. Otherwise the
        // surviving load can post progress after the retry UI has reset, or
        // overlap a second init when the person retries immediately.
        /* ?offlinemodel=base selects the offline model for a measurement run. Absent means tiny,
           which is what ships. The message's modelId still wins when it is present. */
        const offlineModelWanted = (() => {
          try { return new URLSearchParams((self.location && self.location.search) || '').get('offlinemodel') || ''; } catch (e) { return ''; }
        })();
        post('harness-probe', {offlinemodel: offlineModelWanted, fromMessage: m.modelId || null});
        /* the query parameter is a measurement override and wins over the page's own start,
           which carries the model it was initialised with */
        /* Track each load's own state. "The page is not usable" cannot distinguish a VAD the live path
           waits on from a fetch that never settles at all - and allSettled only tolerates a failure if
           the promise actually settles (parent, 2026-12-16). */
        const asrP = ensureAsr(offlineModelWanted || m.modelId || 'tiny');
        const vadP = ensureVad();
        initLoadState = {asr: 'pending', vad: 'pending', at: Math.round(performance.now())};
        asrP.then(() => { initLoadState.asr = 'fulfilled'; }, (e) => { initLoadState.asr = 'rejected: ' + ((e && e.message) || e); });
        vadP.then(() => { initLoadState.vad = 'fulfilled'; }, (e) => { initLoadState.vad = 'rejected: ' + ((e && e.message) || e); });
        const loads = await Promise.allSettled([asrP, vadP]);
        const failed = loads.find(result => result.status === 'rejected');
        if (failed) throw failed.reason;
        useDenoise = !!m.denoise; // init and persisted UI choice must agree
        denoiseWanted = useDenoise;
        post('ready', { modelId: currentModel, denoise: denoiseWanted ? 'warming' : 'off' });
        scheduleDenoiseWarm();
        break;
      }
      case 'init-state': {
        post('init-state', {state: initLoadState, now: Math.round(performance.now())});
        break;
      }
      case 'se-assets': {
        if (m.assets) for (const k in m.assets) __BYTES[k] = m.assets[k];
        if (seAssetsResolve) { const r = seAssetsResolve; seAssetsResolve = null; r(); }
        if (denoiseWanted) scheduleDenoiseWarm();
        break;
      }
      case 'set-denoise': {
        denoiseWanted = !!m.on;
        if (!denoiseWanted) {
          clearTimeout(seWarmTimer);
          useDenoise = false;
          post('denoise-state', { on: false, status: 'off' });
        } else if (liveActive || liveIntent) {
          // Never claim denoise is active mid-take when the model isn't ready.
          // The next take can use it once the warm-up completes.
          if (denoiser) { useDenoise = true; post('denoise-state', { on: true, status: 'ready' }); }
          else { useDenoise = false; scheduleDenoiseWarm(); post('denoise-state', { on: false, status: 'warming' }); }
        } else {
          try {
            await ensureDenoiser();
            if (denoiseWanted) { useDenoise = true; post('denoise-ready', {}); post('denoise-state', { on: true, status: 'ready' }); }
          } catch (e) {
            useDenoise = false;
            denoiseWanted = false;
            post('denoise-unavailable', { message: (e && e.message) || String(e) });
            post('denoise-state', { on: false, status: 'unavailable' });
          }
        }
        break;
      }
      case 'set-refine':
        await setRefine(m.on);
        break;
      case 'live-intent':
        // the mic button is down but getUserMedia/AudioContext are still
        // coming up: treat as capturing for warm-scheduling purposes
        liveIntent = true;
        clearTimeout(liveIntentTimer);
        liveIntentTimer = setTimeout(() => { liveIntent = false; }, 10000); // denial path never sends live-start
        break;
      case 'live-start':
        /* One setup, one fork. The estimator reset, live-ready and the estimator state itself each
           lived in only one branch of this fork and each produced a bug (2026-12-16). Everything both
           engines share runs before the fork now; only work that genuinely differs stays inside it,
           and each remaining branch-local statement has a stated reason to be there. */
        WORK.streamResetRan = 0;
        if (HARNESS.streamreset) {
          WORK.streamResetRan = 1;
          WORK.streamPeak = 0; WORK.streamGainTrace = []; WORK.streamGainUsed = 0;
          WORK.streamClip = (m && m.clip) || '';
          WORK.streamChunks = 0; WORK.streamDecodes = 0; WORK.streamLastText = '';
        }
        liveIntent = false;
        clearTimeout(liveIntentTimer);
        captureChunks = []; captureLen = 0; detectedSamples = 0; liveTiming = { decodeMs: 0, audioMs: 0 }; WORK.streamSegStart = 0; WORK.provDone = 0; WORK.lastProvAt = 0; WORK.provMs = 0; WORK.provCount = 0; WORK.segFullText = '';
        WORK.streamStarts = (WORK.streamStarts || 0) + 1;
        WORK.takeStartWall = Date.now(); WORK.inflight = 0; WORK.maxInflight = 0; WORK.decodeSeq = 0; WORK.lastDecodeEnd = 0;
        if (LIVE_ENGINE === 'stream') {
          /* Branch-local: the streaming engine owns its own recogniser and stream object. */
          await ensureLiveOnline();
          liveStream = liveOnline.createStream();
        } else {
          /* Branch-local: the offline engine needs its VAD, its ASR module and its own preview
             bookkeeping. None of it exists in the streaming path. */
          await ensureVad();
          /* A previous session may have dropped the recogniser on an abort. Guarantee one here so a
             new recording is never fed into a page with no ASR behind it. */
          rebuildsThisSession = 0;
          WORK.decodeCalls = 0; WORK.decodedSamples = 0; WORK.tokens = 0;
          if (!recognizers[currentModel]) { try { await ensureAsr(currentModel); } catch (e) { post('engine-reinit', { model: currentModel, cause: 'live-start-failed', err: String((e && e.message) || e) }); } }
          previewPrefix = ''; previewPrefixLen = 0; previewShownWords = []; previewPrevFresh = []; previewReplaceCount = 0;
          inSpeech = false; speechLen = 0; livePending = []; livePendingLen = 0;
          if (vad) vad.reset();
        }
        /* Say out loud that the engine is listening, from the shared path so neither branch can
           forget it. Until this existed a caller that fed audio straight after live-start lost every
           chunk that arrived while ensureVad() was still running, and the loss was invisible: the
           chunks were accepted and dropped by `if (!liveActive) break`. Measured 2026-12-14: a bench
           that fed immediately lost the first 4 s of an 8 s clip and its transcript looked like a
           product defect. */
        liveActive = true;
        /* STATE-LEAK PROBE (2026-12-18): the second recording of a session reproduces the first one's
           transcript, so report what a take INHERITS at its start rather than assuming the reset ran.
           carry_chunks and carry_len are the previous take's audio if the reset missed; stream tells
           whether a recogniser outlived the previous stop. */
        post('take-start-diag', {carry_chunks: captureChunks.length, carry_len: captureLen,
          stream: !!liveStream, live_engine: LIVE_ENGINE, starts: WORK.streamStarts || 0});
        post('live-ready', {});
        break;
      case 'live-chunk': {
        if (!liveActive) break;
        let pcm = new Float32Array(m.buffer);
        /* The opening chunks decide the caption's first line, and ten runs of one clip showed the
           first-window hash differing in 3 of 10 with an identical onset index and an identical
           received-sample count at onset. Log the first three chunks' length and sample hash so the
           capture side and the schedule side can be told apart (2026-12-17). */
        if (HARNESS.phase) {
          WORK.chunkN = (WORK.chunkN || 0) + 1;
          if (WORK.chunkN <= 3) {
            const arr = new Float32Array(m.buffer);
            let ch = 2166136261 >>> 0;
            for (let i = 0; i < arr.length; i++) {
              const q = Math.round(Math.max(-1, Math.min(1, arr[i])) * 32767) | 0;
              ch ^= (q & 0xffff); ch = Math.imul(ch, 16777619) >>> 0;
              ch ^= ((q >> 16) & 0xffff); ch = Math.imul(ch, 16777619) >>> 0;
            }
            post('pchunk', {n: WORK.chunkN, len: arr.length, h: ch, at: Date.now()});
          } else if (WORK.chunkN <= 4000) {
            /* Full length series with no hash: the chunk-length question (2026-12-17) needs every
               chunk's length, not the first three, to show whether a configuration's stream runs
               short and whether that deficit accumulates. */
            post('pchunk', {n: WORK.chunkN, len: new Float32Array(m.buffer).length, at: Date.now()});
          }
        }
        if (LIVE_ENGINE === 'stream') {
          /* Input level normalisation, shipped. The preview path used to hand the raw chunk to
             acceptWaveform with no gain at all, and a quiet recording produced no preview: clip 1595
             peaks at -44.2 dBFS, decodes 31 times and returns the empty string, while the same audio
             decodes fine through the offline path (measured 2026-12-16). Measured over 25 real clips:
             13/25 clips produced a preview before, 25/25 after, mean finals 71.0% -> 28.9%.

             The estimator: gain = target / peak, where the peak is the loudest sample of the recent
             stream, decaying 0.94 per 100 ms chunk (~1.5 s), seeded from the first chunk's own level
             so the opening 100 ms is not amplified relative to the rest. Gain only ever amplifies
             (clamped 1..64), so loud audio passes through untouched - a constant gain fixes the quiet
             clips and breaks the loud ones (1583 9.4% -> 37.5%), which is why this is per-utterance.

             Device check outstanding: every number above is desktop Chrome through the corpus
             harness. Nothing has been measured on a phone. */
          const src = new Float32Array(m.buffer);
          let pk = 0;
          for (let i = 0; i < src.length; i++) { const a = src[i] < 0 ? -src[i] : src[i]; if (a > pk) pk = a; }
          if (!WORK.streamPeak) WORK.streamPeak = pk;
          WORK.streamPeak = Math.max(pk, WORK.streamPeak * 0.94);
          const gg = Math.max(1, Math.min(64, 0.5 / Math.max(WORK.streamPeak, 1e-6)));
          pcm = new Float32Array(src.length);
          for (let i = 0; i < src.length; i++) pcm[i] = Math.max(-1, Math.min(1, src[i] * gg));
          WORK.streamGainUsed = Math.round(gg * 100) / 100;
          if (!WORK.streamGainTrace) WORK.streamGainTrace = [];
          /* Full series, not the first three: a trace that keeps three values cannot show a cliff and a
             six-second ramp, and that is exactly the shape the level-jump defect has (2026-12-16). */
          if (WORK.streamGainTrace.length < 5000) WORK.streamGainTrace.push(Math.round(gg * 100) / 100);
          try { self.__VANI_GAIN = WORK.streamGainTrace; self.__VANI_PEAK = Math.round(WORK.streamPeak * 1e5) / 1e5; } catch (e) {}
          captureChunks.push(pcm); captureLen += pcm.length;
          const t0 = performance.now();
          liveStream.acceptWaveform(16000, pcm);
          WORK.streamDecodes = WORK.streamDecodes || 0;
          while (liveOnline.isReady(liveStream)) { liveOnline.decode(liveStream); WORK.streamDecodes++; }
          const r = liveOnline.getResult(liveStream);
          liveTiming.decodeMs += performance.now() - t0;
          liveTiming.audioMs = captureLen / 16;
          const text = (r && r.text || '').trim();
          WORK.streamChunks = (WORK.streamChunks || 0) + 1;
          WORK.streamLastText = text;
          /* Provisional first partial. Measured 2026-12-16: the streaming recogniser emits nothing
             before ~1.4 s of audio (min 1.4, median 2.1 over 25 clips) and that floor is the model's,
             not the pipeline's - the corpus's median trailing silence is 0.10 s, so there is no dead
             audio to remove. A live caption cannot wait two seconds, so the first ~0.5 s of buffered
             audio is decoded once through the offline model and shown immediately; the recogniser's
             own partial replaces it as soon as it arrives, and the segment re-decode still settles the
             final. Three promises, each measurable separately. */
          if (!WORK.provDone && captureLen >= 8000) {
            WORK.provDone = 1;
            try {
              const head = concat(captureChunks, captureLen);
              const prov = (decodeBounded(head) || '').trim();
              if (prov) post('partial', { text: collapseRepeats(prov), provisional: true, audio_s: Math.round(captureLen / 160) / 100 });
            } catch (e) { post('prov-failed', { err: String((e && e.message) || e).slice(0, 120) }); }
          }
          if (text) post('partial', { text: collapseRepeats(text) });
          if (liveOnline.isEndpoint(liveStream)) {
            const segId = ++segSeq;
            if (text) post('final', { text: collapseRepeats(text), t: captureLen / 16000, segId });
            /* The streaming recogniser loses the opening of a segment: measured 2026-12-16 over 25
               clips, the preview's deletions are 2.8x over-represented in the first quarter of the
               reference and 19 of 25 previews open on the tail of a word ("UALLY" for "eventually").
               The provisional final is therefore re-decoded once the segment is complete, from the
               same audio buffer, and spliced over it - the preview keeps its latency, and the opening
               is recovered by construction rather than by waiting for a pause. First segment only:
               the loss is at a segment's start, and one extra decode per session is the whole cost. */
            if (WORK.streamSegStart === undefined) WORK.streamSegStart = 0;
            /* Every segment, not only the first: measured on clip 1551, the loss happens at EACH
               segment's start - the recogniser endpoints mid-sentence and the next segment opens on
               the tail of a word ("USE" for "because"). The cost is one offline decode per segment. */
            {
              try {
                const from = WORK.streamSegStart, to = captureLen;
                if (to - from > 1600) {
                  const segAudio = concat(captureChunks, captureLen).subarray(from, to);
                  const fixed = (decodeBounded(segAudio) || '').trim();
                  if (fixed) post('final-replace', { text: fixed, segId, ms: Math.round(performance.now() - t0) });
                }
              } catch (e) { post('seg-redecode-failed', { err: String((e && e.message) || e).slice(0, 120) }); }
            }
            WORK.streamSegStart = captureLen;
            liveOnline.reset(liveStream);
          }
          break;
        }
        liveFeed(pcm);
        break;
      }
      /* Harness-only: time a decode of an arbitrary buffer so the cost of a re-decode can be
         measured as a curve over segment length instead of inferred from a median. Gated on
         HARNESS.bench so the shipped path never takes this branch. */
      case 'bench-decode': {
        if (!HARNESS.bench) { post('bench-refused', {}); break; }
        const bPcm = new Float32Array(m.buffer);
        const bT0 = performance.now();
        let bText = '';
        try { bText = (decodeBounded(bPcm) || '').trim(); } catch (e) { bText = ''; }
        /* text as well as chars: the window sweep asks what a bounded window decodes TO, and a
           character count cannot be scored against a reference. Harness-gated like the rest. */
        post('bench-done', {audio_s: Math.round(bPcm.length / 160) / 100, ms: Math.round((performance.now() - bT0) * 10) / 10, chars: bText.length, text: bText, rep: m.rep || 0, win_s: m.win_s || null, at_s: m.at_s || null});
        break;
      }
      /* RETRY-NORMALISE (2026-12-18): the page decided a take's transcript is too sparse for its own
         audio, and hands back THE SAME AUDIO with the ingest normaliser already applied. This replays
         the live pipeline over it - the same VAD, the same windows, the same segment decode - with the
         UI messages suppressed, and returns the text. A real second pass through the same instrument:
         the only thing that differs from the first pass is the level of the audio. */
      case 'retry-normalise': {
        const retryAudio = new Float32Array(m.buffer);
        const retryAudioS = Math.round(retryAudio.length / 160) / 100;
        try {
          await ensureVad();
          await ensureAsr(currentModel);
          if (vad) vad.reset();
          inSpeech = false; speechLen = 0; livePending = []; livePendingLen = 0;
          captureChunks = []; captureLen = 0; liveTiming = { decodeMs: 0, audioMs: 0 };
          lastSegEnd = NaN; segGuardFires = 0; liveVadPeak = 0; vadSpeechEndSamples = 0; segSpans = [];
          previewPrefix = ''; previewPrefixLen = 0; previewShownWords = []; previewPrevFresh = [];
          retryCollect = { texts: [] };
          const RETRY_CH = 1024;
          for (let i = 0; i < retryAudio.length; i += RETRY_CH) {
            liveFeed(retryAudio.subarray(i, Math.min(retryAudio.length, i + RETRY_CH)));
          }
          if (vad) {
            vad.flush();
            while (!vad.isEmpty()) {
              const seg = vad.front(); vad.pop();
              const st = Number.isFinite(seg.start) ? seg.start : Math.max(0, captureLen - (seg.samples ? seg.samples.length : 0));
              finishSegment(seg.samples, st);
            }
            vad.reset();
          }
          const texts = retryCollect.texts.slice();
          retryCollect = null;
          inSpeech = false; speechLen = 0; livePending = []; livePendingLen = 0;
          captureChunks = []; captureLen = 0; liveVadPeak = 0;
          post('retry-done', { id: m.id, text: texts.join(' ').trim(), pieces: texts.length, audio_s: retryAudioS });
        } catch (e) {
          retryCollect = null;
          try { if (vad) vad.reset(); } catch (e2) {}
          captureChunks = []; captureLen = 0; inSpeech = false; speechLen = 0; livePending = []; livePendingLen = 0;
          post('retry-done', { id: m.id, text: '', error: String((e && e.message) || e).slice(0, 200), audio_s: retryAudioS });
        }
        break;
      }
      case 'live-stop': {
        if (LIVE_ENGINE === 'stream' && liveActive) {
          post('stream-diag', {clip: WORK.streamClip || '', chunks: WORK.streamChunks || 0, decodes: WORK.streamDecodes || 0, last_text: WORK.streamLastText || '', gain: WORK.streamGainUsed || 0, peak: WORK.streamPeak || 0, gtrace: WORK.streamGainTrace || [], starts: WORK.streamStarts || 0, prov_ms: Math.round(WORK.provMs || 0), prov_count: WORK.provCount || 0, audio_ms: Math.round(captureLen / 16), resetBefore: WORK.streamResetBefore, resetRan: WORK.streamResetRan || 0});
          WORK.streamChunks = 0; WORK.streamDecodes = 0; WORK.streamLastText = '';
          const r = liveOnline.getResult(liveStream);
          const text = (r && r.text || '').trim();
          const stopSeg = ++segSeq;
          if (text) post('final', { text, t: captureLen / 16000, segId: stopSeg });
          const audio = concat(captureChunks, captureLen);
          /* The last segment has no endpoint of its own, so its opening loss has to be repaired here,
             the same way the endpoint path repairs an earlier segment: re-decode the span from the
             last reset to the end, and splice the result over the provisional final. Measured
             2026-12-16: clips whose text only settles at stop (1578, 1593, 1549) were still opening
             on a word fragment until this existed. */
          if (stopSeg > 0 && audio.length > 1600) {
            try {
              const from = Math.min(WORK.streamSegStart || 0, audio.length);
              const fixed = (decodeBounded(audio.subarray(from)) || '').trim();
              if (fixed) post('final-replace', { text: fixed, segId: stopSeg, at: 'stop' });
            } catch (e) { post('seg-redecode-failed', { where: 'stop', err: String((e && e.message) || e).slice(0, 120) }); }
          }
          const timing = { decodeMs: Math.round(liveTiming.decodeMs), audioMs: Math.round(liveTiming.audioMs) };
          captureChunks = []; captureLen = 0; liveTiming = { decodeMs: 0, audioMs: 0 };
          liveActive = false; liveIntent = false; clearTimeout(liveIntentTimer);
          if (liveStream) { liveStream.free(); liveStream = null; }
          /* The streaming recogniser loses the first one to two seconds of a session
             (docs/LEADING-WORD-LOSS.md), so its own transcript is not what gets saved. The
             buffered audio is decoded through the offline path and the page replaces the
             transcript with that. Without this, a recording saved from this branch keeps a
             transcript missing its opening and nothing on screen says so. */
          let sessionRefined = null;
          try {
            await ensureAsr(currentModel);
            /* Stamp which offline model actually produced the saved transcript: the label on this
               number was wrong for a whole session because nothing recorded it. */
            post('asr-model', {modelId: currentModel});
            sessionRefined = (decodeBounded(audio) || '').trim();
          } catch (e) { sessionRefined = null; }
          if (sessionRefined) post('session-refined', { text: sessionRefined, audio_s: Math.round(audio.length / 160) / 100, source: 'offline' });
          post('work', { decode_calls: WORK.decodeCalls, decoded_audio_s: Math.round(WORK.decodedSamples) / 16000, tokens: WORK.tokens, heap_mb: (asrModule && asrModule.HEAPU8) ? Math.round(asrModule.HEAPU8.length / 1048576 * 10) / 10 : null, ...memProbe(), heap_keys: asrModule ? Object.keys(asrModule).filter(k => /heap|memory/i.test(k)).join(',') : null });
        post('live-stopped', { buffer: audio.buffer, timing, speech_s: Math.round(detectedSamples / 160) / 100,
          decode_end_s: Math.round(lastSegEnd / 160) / 100, speech_end_s: Math.round(vadSpeechEndSamples / 160) / 100,
          short_by_s: Math.round(Math.max(0, vadSpeechEndSamples - (Number.isFinite(lastSegEnd) ? lastSegEnd : 0)) / 160) / 100,
          seg_spans: segSpans.slice(), speech_samples: detectedSamples, vad_speech_end_samples: vadSpeechEndSamples,
          /* The VAD's detected runs, merged: [[from,to],...] in samples. Coverage and the largest hole are
             both computed from these and from seg_spans, in the page, so the numbers travel with the take. */
          vad_runs: (() => { const runs = []; let start = -1, idx = 0;
            for (const row of (self.__VANI_VAD || [])) { const d = row && row[1]; const pos = idx * 512;
              if (d && start < 0) start = pos; if (!d && start >= 0) { runs.push([start, pos]); start = -1; } idx++; }
            if (start >= 0) runs.push([start, idx * 512]); return runs; })() }, [audio.buffer]);
          break;
        }
        liveIntent = false;
        clearTimeout(liveIntentTimer);
        const { audio, timing } = liveStop();
        /* The guarantee: a session that never produced a word still hands back the words.
           The VAD can miss an entire clip - at 10 dB babble FLEURS 1548 sits just under the
           shipped threshold (detects at 0.40, not at 0.45) and produced no partials and no
           final - while the same audio decodes at 26.7% WER once the engine sees it. So when
           nothing was produced, decode the buffered audio once and post it. Guarded by RMS so
           a genuinely quiet recording still comes back empty instead of invented. */
        /* WHAT THIS GUARANTEES: the transcript is not EMPTY. What it does NOT guarantee: that
           the transcript is TRUE. On a loud-babble clip with no target speech the normal live
           path emits a confident invented sentence (measured 2026-12-13: "It's real
           disadvantage. I'm going to do a presence in Valley for 10 minutes.") and no
           fallback-side gate can fix that, because it happens before this code runs. The
           fallback is not a quality gate.
           Open risk, stated here rather than discovered later: a session whose audio is loud
           babble that the VAD misses entirely would pass the RMS guard and be decoded into
           words nobody said. Measured 2026-12-13: a pure-babble clip at a realistic level does
           NOT exercise this path - the VAD detects it and the normal live path transcribes the
           babble itself (1 final, invented sentence, with the fallback both on and off), so
           that failure is baseline behaviour, not this code. The guard's reverse case is
           therefore still unmeasured. */
        const dropsBeforeStop = guardDrops;
        let fbErr = null, fbBufLen = -1;
        let liveRms = 0;
        { let e = 0; for (let i = 0; i < audio.length; i++) e += audio[i] * audio[i]; liveRms = audio.length ? Math.sqrt(e / audio.length) : 0; }
        /* NOTE: keyed on liveProduced, which turns true as soon as a PARTIAL is shown. A session
           that showed a partial and never produced a final would therefore skip this fallback.
           Tried keying it on `segSeq === 0` on 2026-12-14 and the whole block stopped being
           reached on 1526 (no probe, no final, no event) - cause not yet found, so the verified
           condition is kept and the open question is recorded in docs/FINDINGS-2026-12-13.md. */
        if (!finalSeen && audio.length >= 16000) {
          const rms = liveRms;
          if (HARNESS.noguard || rms > HARNESS.rmsguard) {            // default ~-50 dBFS: silence stays silent
            const t0 = performance.now();
            let fb = null;
            lastDecodeError = null;
            fbBufLen = audio.buffer ? audio.buffer.byteLength : -1;
            try { fb = asrDecode(audio); } catch (err) {
              lastDecodeError = String((err && err.message) || err);
            }
            fbErr = lastDecodeError;
            if (!fb && fbErr) {
              /* The decode failed because the recogniser was gone. Rebuild it and retry once: a
                 session that aborted still gets its words if the audio is intact. */
              try {
                await reinitAsr(currentModel);
                lastDecodeError = null;
                /* Decode in bounded chunks. One decode of the whole 13.74 s buffer aborts with a
                   C++ exception in the state a live session leaves behind, on audio that carries
                   nothing a decoder can reject (0 NaN, 0 inf, max |sample| 0.61) and that decodes
                   in one call on the file path. Two halves of the SAME buffer decode cleanly (57
                   and 93 characters), so the abort depends on the size of one decode allocation,
                   not on the samples. Chunks stay under the 8 s ceiling the VAD already uses. */
                const CH = Math.max(1, Math.round(HARNESS.fallbackchunk * 16000));
                const parts = [];
                for (let o = 0; o < audio.length; o += CH) {
                  const seg = audio.subarray(o, Math.min(o + CH, audio.length));
                  let t = asrDecode(seg);
                  /* Do NOT skip here. The first version skipped the chunk whenever the decode threw,
                     before the retry below could run, so a chunk that threw was silently dropped
                     while a chunk that merely returned nothing was retried - measured 2026-12-14:
                     the same 5 s of audio decodes to 41 characters on the direct path right after
                     the failure, so the retry path was the defect, not the audio. */
                  const threw = !!lastDecodeError;
                  lastDecodeError = null;
                  /* A chunk that decodes to ZERO words is retried at half the size before it is
                     accepted as empty. Above ~10 s a decode returns nothing instead of throwing
                     (measured 2026-12-14: 9 s gives WER 7.4%, 10 s and above give no words, no
                     error), so this turns a silent cliff into graceful degradation and makes the
                     8 s default's distance from the boundary stop mattering. */
                  if (!t && seg.length >= 16000) {
                    /* Rebuild before the retry. A failed decode leaves the recogniser unable to
                       decode anything: a direct 5 s chunk of this clip decodes at WER 22.2% while
                       the SAME 5 s half, decoded right after a failed 10 s decode, returns
                       nothing. So the retry needs a fresh instance, not just smaller audio. */
                    /* Before rebuilding, ask whether the recogniser can decode ANYTHING: if the
                       page carries an unrelated 5 s buffer (window.__PROBE), decode it here. Text
                       means the poison is tied to the audio that failed; nothing means the
                       recogniser is dead for everything and a rebuild is the only lever. */
                    try {
                      const pr = (typeof window !== 'undefined' && window.__PROBE) || null;
                      if (pr) { const pt = asrDecode(pr); post('fallback-probe', { probe: 'unrelated', probe_len: pr.length, probe_text_len: pt ? pt.length : 0, err: lastDecodeError }); lastDecodeError = null; }
                    } catch (e) {}
                    try { await reinitAsr(currentModel); } catch (e) {}
                    lastDecodeError = null;
                    const mid = Math.floor(seg.length / 2);
                    /* Same defect as the one that caused the cliff: do not skip the whole chunk
                       because one half threw. Keep whatever the other half produced. */
                    let a = asrDecode(seg.subarray(0, mid));
                    const aThrew = !!lastDecodeError; lastDecodeError = null;
                    if (aThrew) a = '';
                    let b = asrDecode(seg.subarray(mid));
                    const bThrew = !!lastDecodeError; lastDecodeError = null;
                    if (bThrew) b = '';
                    t = ((a || '') + ' ' + (b || '')).trim();
                    if (t) post('repetition-recovered', { audio_s: Math.round(seg.length / 160) / 100, words: t.split(/\s+/).filter(Boolean).length, half_retry: 1, after_throw: threw ? 1 : 0 });
                  }
                  if (t) parts.push(t);
                }
                fb = parts.join(' ').trim();
                fbErr = null;
              } catch (err) { fbErr = String((err && err.message) || err); }
            }
            timing.decodeMs += Math.round(performance.now() - t0);
            if (fb) { liveProduced = true; finalSeen = true; post('final', { text: fb, t: audio.length / 16000, segId: ++segSeq, fallback: 'chunked', digit_guard: digitGuard(fb, audio.length / 16000) || (HARNESS.stability ? stabilityGuard(fb, audio, null, NaN) : null) }); }
            if (!fb) {
              /* DIAGNOSTIC (temporary): name why the fallback returned nothing. A thrown decode
                 and a detached/zero-length buffer both look like "decode-empty" from outside. */
              let chk = 0;
              for (let i = 0; i < audio.length; i += 97) chk = (chk * 31 + Math.round(audio[i] * 32767)) | 0;
              post('fallback-probe', {
                n: audio.length,
                buf_len: audio.buffer ? audio.buffer.byteLength : -1,
                view_len: audio.byteLength,
                chk,
                err: fbErr,
                guard_drops: guardDrops - dropsBeforeStop,
                model: currentModel,
              });
            }
          }
        }
        /* A session that ends with no words must SAY SO. Silence reported as success is the
           defect (measured 2026-12-14: FLEURS 1526, 1616, 1573 produced zero finals and no
           error). The reason is named so the page can show it and so a run's failure is
           diagnosable after the fact: too-short (nothing fed), below-rms-guard (the buffered
           audio is quieter than -50 dBFS, so no fallback decode is attempted), decode-empty
           (the fallback decoded the buffered audio and got nothing back). */
        if (segSeq === 0) {
          post('no-transcript', {
            reason: audio.length < 16000 ? 'too-short' : (liveRms <= 0.003 ? 'below-rms-guard' : (guardDrops > dropsBeforeStop ? 'repetition-discarded' : (fbErr ? 'decode-threw' : 'decode-empty'))),
            fb_err: fbErr, fb_buf_len: fbBufLen,
            guard_drops: guardDrops - dropsBeforeStop,
            audio_s: Math.round(audio.length / 160) / 100,
            rms_db: audio.length ? Math.round(20 * Math.log10(Math.max(liveRms, 1e-9)) * 10) / 10 : null,
          });
        }
        post('work', { decode_calls: WORK.decodeCalls, decoded_audio_s: Math.round(WORK.decodedSamples) / 16000, tokens: WORK.tokens, heap_mb: (asrModule && asrModule.HEAPU8) ? Math.round(asrModule.HEAPU8.length / 1048576 * 10) / 10 : null, ...memProbe(), heap_keys: asrModule ? Object.keys(asrModule).filter(k => /heap|memory/i.test(k)).join(',') : null });
        post('live-stopped', { buffer: audio.buffer, timing, speech_s: Math.round(detectedSamples / 160) / 100,
          decode_end_s: Math.round(lastSegEnd / 160) / 100, speech_end_s: Math.round(vadSpeechEndSamples / 160) / 100,
          short_by_s: Math.round(Math.max(0, vadSpeechEndSamples - (Number.isFinite(lastSegEnd) ? lastSegEnd : 0)) / 160) / 100,
          seg_spans: segSpans.slice(), speech_samples: detectedSamples, vad_speech_end_samples: vadSpeechEndSamples,
          /* The VAD's detected runs, merged: [[from,to],...] in samples. Coverage and the largest hole are
             both computed from these and from seg_spans, in the page, so the numbers travel with the take. */
          vad_runs: (() => { const runs = []; let start = -1, idx = 0;
            for (const row of (self.__VANI_VAD || [])) { const d = row && row[1]; const pos = idx * 512;
              if (d && start < 0) start = pos; if (!d && start >= 0) { runs.push([start, pos]); start = -1; } idx++; }
            if (start >= 0) runs.push([start, idx * 512]); return runs; })() }, [audio.buffer]);
        pumpRefine();  // mic is off: base verifies the drafts now
        scheduleDenoiseWarm();
        break;
      }
      /* DIAGNOSTIC: decode a buffer the caller supplies, right after a session that failed, to
         ask whether the recogniser can decode ANYTHING. Text means the poison is tied to the audio
         that failed; nothing means the recogniser is dead for everything. */
      case 'probe-decode': {
        const t = asrDecode(new Float32Array(m.buffer));
        post('probe-result', { probe: m.probe || null, samples: m.buffer.byteLength / 4, text_len: t ? t.length : 0, head: t ? t.slice(0, 60) : null, err: lastDecodeError, keys: lastResultKeys, json: lastResultJson });
        break;
      }
      case 'transcribe-buffer': {
        await ensureAsr(m.modelId || currentModel);
        if (m.denoise) await ensureDenoiser();
        await ensureVad();
        let samples = new Float32Array(m.buffer);
        const id = m.id;
        /* Input level normalisation, the same rule the streaming preview now uses. The file path had
           none: clip 1633 peaks at -40.9 dBFS and the whole-clip decode returned the EMPTY STRING,
           while the same audio through whisper gave 5.3% (measured 2026-12-16). An empty transcript
           with no indication that anything went wrong is the worst failure this product can produce,
           so the fix belongs here and not only in the preview.
           Amplify only (clamped 1..64): loud audio is passed through untouched, which is what keeps a
           constant gain from breaking the loud clips. */
        {
          let pk = 0;
          for (let i = 0; i < samples.length; i++) { const a = samples[i] < 0 ? -samples[i] : samples[i]; if (a > pk) pk = a; }
          const g = Math.max(1, Math.min(64, 0.5 / Math.max(pk, 1e-6)));
          WORK.fileGain = Math.round(g * 100) / 100;
          WORK.filePeak = Math.round(pk * 100000) / 100000;
          if (g > 1) { const scaled = new Float32Array(samples.length); for (let i = 0; i < samples.length; i++) scaled[i] = Math.max(-1, Math.min(1, samples[i] * g)); samples = scaled; }
        }
        let segs = [];
        for (let off = 0; off < samples.length; off += VAD_WIN * 10) {
          vad.acceptWaveform(samples.subarray(off, Math.min(off + VAD_WIN * 10, samples.length)));
          while (!vad.isEmpty()) { const s = vad.front(); vad.pop(); segs.push(s); }
          post('file-progress', { id, pct: 0.1 * off / samples.length });
        }
        vad.flush();
        while (!vad.isEmpty()) { const s = vad.front(); vad.pop(); segs.push(s); }
        vad.reset();
        /* Measurement knob, not a product setting: ?wholeclip=1 decodes the whole file in ONE
           pass, no VAD segmentation and no stitching. It is the control that decides whether a
           long-utterance gap belongs to the pipeline or to the model - same weights, one decode. */
        /* The file path decodes the whole clip in ONE pass by default (2026-12-13). Measured on
           the same splices at 62, 122 and 244 s, whole-clip is 2.6-7.1 points better than
           segmenting and stitching, the gap does not grow with length, and the cost is linear
           (11-13x realtime up to 9.4 minutes). ?wholeclip=0 restores the segmented path.
           The live path is untouched: realtime needs segments. */
        if (HARNESS.wholeclip || HARNESS.filewhole) segs = [{ samples, start: 0, end: samples.length }];
        if (!segs.length && samples.length > 1600) segs = [{ samples, start: 0, end: samples.length }];
        let pieces = [];
        let lastProgress = 0;
        const segRows = [];
        let floorDb = null;
        for (let i = 0; i < segs.length; i++) {
          let pcm = segs[i].samples;
          if (m.denoise && denoiser) pcm = denoiseOrRaw(pcm);
          const segStart = typeof segs[i].start === 'number' ? segs[i].start : 0;
          const segEnd = typeof segs[i].end === 'number' ? segs[i].end : segStart + pcm.length;
          let feats = null, babbleLike = false;
          if (HARNESS.padgate === 'snr' && floorDb === null) {
            /* minimum-statistics noise floor for the whole utterance: 10th percentile of
               512-sample frame RMS in dB. Padding is safe when the speech is well above
               the floor; at 0 dB the floor is the babble and the gap collapses. */
            const fl = [];
            for (let o = 0; o + 512 <= samples.length; o += 512) {
              let acc = 0;
              for (let k = 0; k < 512; k++) acc += samples[o + k] * samples[o + k];
              fl.push(20 * Math.log10(Math.sqrt(acc / 512) + 1e-9));
            }
            fl.sort((a, b) => a - b);
            floorDb = fl.length ? fl[Math.floor(fl.length * 0.10)] : -120;
          }
          if (HARNESS.dumpsegs || HARNESS.padgate || HARNESS.dropnoise) {
            const ctxS = Math.max(0.3, HARNESS.padpre), ctxE = Math.max(0.3, HARNESS.padpost);
            const pre = samples.subarray(Math.max(0, Math.round(segStart - ctxS * 16000)), Math.round(segStart));
            const post = samples.subarray(Math.round(segEnd), Math.min(samples.length, Math.round(segEnd + ctxE * 16000)));
            const sp = segFeatures(pcm), fp = segFeatures(pre), fq = segFeatures(post);
            feats = {dur_s: Math.round(pcm.length / 160) / 100, seg_flat: Math.round(sp.flat * 1e4) / 1e4, seg_rms: Math.round(sp.rms * 1e5) / 1e5,
                     pre_flat: Math.round(fp.flat * 1e4) / 1e4, pre_rms: Math.round(fp.rms * 1e5) / 1e5,
                     post_flat: Math.round(fq.flat * 1e4) / 1e4, post_rms: Math.round(fq.rms * 1e5) / 1e5};
            feats.ctx_flat = Math.max(fp.flat, fq.flat);
            feats.ctx_rms_ratio = sp.rms > 1e-6 ? Math.round(Math.max(fp.rms, fq.rms) / sp.rms * 1e4) / 1e4 : 0;
            babbleLike = feats.ctx_flat >= HARNESS.flatthr && feats.ctx_rms_ratio >= HARNESS.ctxratio;
          }
          if (HARNESS.padgate === 'cmp') {
            const MAXS = Math.round(16000 * HARNESS.maxseg);
            if (pcm.length <= MAXS) {
              const t0 = performance.now();
              const rawText = collapseRepeats(asrDecode(pcm));
              const a0 = Math.max(0, Math.round(segStart - (HARNESS.padpre || 0.3) * 16000));
              const b0 = Math.min(samples.length, Math.round(segEnd + (HARNESS.padpost || 0.2) * 16000));
              const padText = collapseRepeats(asrDecode(samples.subarray(a0, b0)));
              const pick = chooseDecode(rawText, padText);
              if (pick.text) pieces.push({text: pick.text, t0: segStart / 16000, t1: segEnd / 16000, ms: Math.round(performance.now() - t0)});
              if (HARNESS.dumpsegs) segRows.push(Object.assign({i, text: pick.text, why: pick.why, raw: rawText, padded: padText, disagree: rawText !== padText}, feats || {}));
              continue;
            }
          }
          let usePad = !(HARNESS.padgate === 'babble' && babbleLike);
          if (HARNESS.padgate === 'snr' && feats) {
            const segDb = 20 * Math.log10(feats.seg_rms + 1e-9);
            feats.snr_db = Math.round((segDb - floorDb) * 10) / 10;
            usePad = feats.snr_db >= HARNESS.snrthr;
          }
          if ((HARNESS.padpre || HARNESS.padpost) && usePad) {
            const a = Math.max(0, Math.round(segStart - HARNESS.padpre * 16000));
            const b = Math.min(samples.length, Math.round(segEnd + HARNESS.padpost * 16000));
            pcm = samples.subarray(a, b);
          }
          // decode aborts in wasm past ~10s of audio in one call (measured):
          // hard-chunk every segment under that, whatever the VAD emitted
          const MAXSEG = Math.round(16000 * HARNESS.maxseg);
          /* Cut where the audio is quiet, not where the clock says.
             Measured 2026-12-13: the same clips score 0% WER decoded individually and 39% spliced,
             with deletions dominating - a fixed cut landing inside a word removes words rather
             than mishearing them. So each cut is moved to the quietest 20 ms window within half a
             second of the cap, which is where a word boundary can actually be. If the whole window
             is speech there is nothing to find and the cut stays where the cap put it. */
          const QUIET_WIN = 320;                       // 20 ms
          /* ?cutsearch=<seconds> widens the search either side of the cap for a quieter boundary.
             Measured 2026-12-13 on a 79 s splice, 184 reference words: 0.5 s 42.39%, 1.0 s 34.24%,
             2.0 s 30.43%, 3.0 s 30.43% (saturated by the clamp below). So 2 s ships: it recovers
             twelve points, and the remaining gap to the 13.71% per-utterance figure is where the
             wasm's one-call length ceiling starts to bind. */
          const CUT_SEARCH = (() => {
            try { const v = Number(new URLSearchParams((self.location && self.location.search) || '').get('cutsearch')); return Number.isFinite(v) && v > 0 ? v : 2; } catch (e) { return 2; }
          })();
          const quietCut = (from, to) => {
            const span = Math.round(CUT_SEARCH * 16000);
            /* A cut may move later, but never past the length the wasm will decode in one call.
               Measured 2026-12-13 by feeding one uncut buffer per length: 8 s decodes in 1106 ms,
               8.5 s in 677 ms, 9.0 s in 599 ms, and 9.4 s traps with "Aborted(undefined)" - a hard
               abort, not a slow path, and it takes the whole file's decode with it. So the clamp is
               9.0 s, the longest length actually measured to work, not a round number near the
               edge. */
            const MAX_CHUNK = Math.round(9.0 * 16000);
            const lo = Math.max(from + QUIET_WIN, to - span);
            const hi = Math.min(pcm.length - QUIET_WIN, to + span, from + MAX_CHUNK);
            let best = to, bestE = Infinity;
            for (let p2 = lo; p2 <= hi; p2 += QUIET_WIN) {
              let e = 0;
              for (let k = 0; k < QUIET_WIN; k++) e += pcm[p2 + k] * pcm[p2 + k];
              if (e < bestE) { bestE = e; best = p2; }
            }
            return best > from + QUIET_WIN ? best : to;
          };
          /* A tail shorter than one second is merged into the chunk before it rather than decoded
             on its own. Measured 2026-12-13: clip 1539 (8.46 s, mean -60 dBFS) hangs the decoder
             for minutes when the cut leaves a 0.46 s tail, and completes in 1.7 s when the whole
             8.46 s is one chunk. A short quiet tail is exactly the input a greedy decoder can
             loop on, and because the decode is synchronous it freezes the page while it does. */
          const MINTAIL = 16000;                       // 1 s
          /* ?overlap=<seconds> makes consecutive chunks share audio, and the shared region is
             decoded twice so a boundary inside a word falls inside something both decodes heard.
             Measured 2026-12-13: the error at a boundary shows up as insertions (the decoder
             inventing across a cut), so the point is to give it context on both sides rather than
             to make the cut perfect.

             MERGE RULE, stated before the run: the running transcript keeps every word it has; a
             new chunk contributes only the words after the longest suffix of the running transcript
             that matches a prefix of the new chunk's text (word-normalised, punctuation ignored).
             The match is capped at half the new text so a short chunk cannot swallow the tail it
             was meant to extend. NO match means the two decodes disagree about the shared audio:
             the chunk is appended whole and counted as a merge failure, because appending it whole
             is the only thing that loses no speech - the count is how the cost is reported. */
          const OVERLAP = (() => {
            /* Read from HARNESS, not from self.location: the worker's own URL carries no query string,
               so the old location-based read could never be set from a harness flag. Measured
               2026-12-16: ?overlap=0.8 on the bench produced pieces byte-identical to baseline,
               because the value never reached this line. */
            try { if (HARNESS.overlap > 0) return HARNESS.overlap; const v = Number(new URLSearchParams((self.location && self.location.search) || '').get('overlap')); return Number.isFinite(v) && v >= 0 ? v : 0; } catch (e) { return 0; }
          })();
          const OVERLAP_SAMPLES = Math.round(OVERLAP * 16000);
          const mWord = (w) => String(w).toLowerCase().replace(/[’']/g, '').replace(/[^\p{L}\p{N}]/gu, '');
          const merged = [];
          let joins = 0, noMatch = 0;
          for (let c0 = 0; c0 < pcm.length; ) {
            const cap = Math.min(c0 + MAXSEG, pcm.length);
            let end = cap >= pcm.length ? cap : quietCut(c0, cap);
            /* A short tail is merged into the chunk before it, but ONLY when the merge keeps the
               chunk inside the length the wasm actually decodes. Measured 2026-12-16 on clip 1633
               (9.48 s): the cut lands near 9.0 s, the 0.48 s tail is below MINTAIL, the merge pushes
               the chunk to 9.48 s, and the decode returns the EMPTY STRING - no trap, so the
               split-and-retry below never fired and the user got nothing back. The tail now stays
               its own chunk when merging would cross MAX_CHUNK. */
            if (pcm.length - end < MINTAIL && pcm.length <= Math.round(9.0 * 16000)) end = pcm.length;
            const chunk = pcm.subarray(c0, end);
            const t0 = performance.now();
            /* The wasm traps on a single call past about 9.3 s of audio (measured: 9.25 s decodes,
               9.3 s aborts, content-independent), and the engine survives the trap - the same page
               decodes normally afterwards. The clamp above should keep a chunk under the limit, but
               a trap here used to fail the whole file. Split and retry instead, twice at most, so
               the failure mode is "one chunk is decoded in two pieces" rather than "the recording
               is lost". */
            let abortRetries = 0, emptyRetries = 0;
            const decodeSplit = (buf, depth) => {
              try {
                const out = asrDecode(buf);
                /* Silent failure: the decoder can return empty on a chunk it cannot handle without
                   throwing (measured 2026-12-16, clip 1633 at 9.48 s). An empty transcript is the
                   worst failure this product can produce, so an empty result on a chunk long enough
                   to split is retried in halves before it is accepted. */
                if ((!out || !String(out).trim()) && depth < 2 && buf.length > 16000 * 3) {
                  const mid = Math.floor(buf.length / 2);
                  const a = decodeSplit(buf.subarray(0, mid), depth + 1);
                  const b = decodeSplit(buf.subarray(mid), depth + 1);
                  const joined = [a, b].filter(t => t && String(t).trim()).join(' ').trim();
                  if (joined) { emptyRetries++; return joined; }
                }
                return out;
              }
              catch (e) {
                if (depth >= 2 || buf.length < 3200) throw e;
                if (depth === 0) abortRetries++;
                const mid = Math.floor(buf.length / 2);
                return (decodeSplit(buf.subarray(0, mid), depth + 1) + ' ' + decodeSplit(buf.subarray(mid), depth + 1)).trim();
              }
            };
            /* FINAL-CHUNK DROP ARM (HARNESS.finaldrop, seconds; 0 = off, shipped behaviour).
               A final chunk shorter than the threshold is not decoded at all: it is recorded as a
               dropped piece and contributes nothing to the transcript, so the page shows nothing
               rather than an invented word. This is the audio-side alternative to a text gate: it
               never inspects the words, so it cannot be fooled by what the decoder made up.
               Measured 2026-12-16: the engine invents text for a short final chunk whether it holds
               silence (0.76 s -> "You") or genuine speech (1.52 s -> "Now let them have hope"), so
               the choice on such a chunk is fabrication or nothing. */
            const isFinalChunk = end >= pcm.length;
            const finalDrop = HARNESS.finaldrop > 0 && isFinalChunk && pieces.length > 0
              && chunk.length < Math.round(HARNESS.finaldrop * 16000);
            const text = finalDrop ? '' : decodeSplit(chunk, 0);
            const ms = performance.now() - t0;
            if (finalDrop) post('finaldrop', { id, len_s: Math.round(chunk.length / 160) / 100, threshold_s: HARNESS.finaldrop, prev_pieces: pieces.length });
            const drop = HARNESS.dropnoise && babbleLike && feats && feats.dur_s < 0.6;
            if (text && !drop) {
              if (!OVERLAP_SAMPLES || !merged.length) {
                merged.push(...String(text).split(/\s+/).filter(Boolean));
              } else {
                const fresh = String(text).split(/\s+/).filter(Boolean);
                const cap2 = Math.floor(fresh.length / 2);
                let k = 0;
                /* Fuzzy: the largest overlap that agrees on most words rather than all of them.
                   Exact matching found no match at 11 of 12 joins (measured), because two decodes
                   of the same audio differ where their left context differs. Tolerating a quarter
                   of the overlap as mismatches lets the alignment survive one or two different
                   words at a boundary without letting an unrelated chunk match by accident. */
                for (let kk = Math.min(cap2, merged.length); kk > 0; kk--) {
                  let bad = 0;
                  for (let j = 0; j < kk; j++) { if (mWord(merged[merged.length - kk + j]) !== mWord(fresh[j])) bad++; }
                  if (bad <= Math.max(1, Math.floor(kk * 0.25))) { k = kk; break; }
                }
                joins++;
                if (k === 0) noMatch++;
                merged.push(...fresh.slice(k));
              }
              pieces.push({ text, t0: (segStart + c0) / 16000, t1: (segStart + c0 + chunk.length) / 16000, ms: Math.round(ms) });
            }
            if (HARNESS.dumpsegs) segRows.push(Object.assign({i, text: drop ? '' : text, dropped: drop, babble_like: babbleLike}, feats || {}));
            if (end >= pcm.length) break;
            c0 = Math.max(c0 + 1600, end - OVERLAP_SAMPLES);
          }
          if (OVERLAP_SAMPLES && merged.length) {
            /* One merged transcript replaces the per-chunk pieces, so the scorer sees what a person
               would read rather than the same words twice. */
            pieces.length = 0;
            pieces.push({ text: merged.join(' '), t0: segStart / 16000, t1: (segStart + pcm.length) / 16000, ms: 0 });
          }
          if (OVERLAP_SAMPLES) post('overlap-merges', { id, joins, no_match: noMatch, words: merged.length });
          const now = performance.now();
          if (now - lastProgress > 2000 || i === segs.length - 1) {
            lastProgress = now;
            post('file-progress', { id, pct: 0.1 + 0.9 * (i + 1) / segs.length, partial: pieces.map(p => p.text).join(' ') });
          }
        }
        if (HARNESS.annotstrip) {
          const removedAll = [];
          for (const pc of pieces) {
            const r = stripAnnotations(pc.text);
            if (r.removed.length) { pc.text = r.text; removedAll.push(...r.removed); }
          }
          WORK.annotRemoved = (WORK.annotRemoved || 0) + removedAll.length;
          if (removedAll.length) post('annot-strip', {id, removed: removedAll, n: removedAll.length, vocab: ANNOT_VOCAB_VERSION});
        }
        post('file-done', { id, pieces, segs: HARNESS.dumpsegs ? segRows : null, harness: HARNESS, file_gain: WORK.fileGain || 0, file_peak: WORK.filePeak || 0, abort_retries: typeof abortRetries === 'number' ? abortRetries : 0, empty_retries: typeof emptyRetries === 'number' ? emptyRetries : 0, annot_removed: WORK.annotRemoved || 0 });
        break;
      }
      /* Measurement path for a streaming (online) model. Not wired into the app:
         ?model=stream is not a product switch, it exists so the streaming route can be
         measured against the same clip and the same harness as the offline path. */
      case 'stream-bench': {
        const dir = '/mdl-stream';
        if (!asrModule) asrModule = await loadWasmModule('asr');
        if (!asrModule.FS.analyzePath(dir).exists) asrModule.FS.mkdir(dir);
        const names = {encoder: 'encoder.onnx', decoder: 'decoder.onnx', joiner: 'joiner.onnx', tokens: 'tokens.txt'};
        const t0Total = performance.now();
        const tLoad = performance.now();
        for (const [k, local] of Object.entries(names)) {
          const buf = new Uint8Array(await (await fetch(m.urls[k])).arrayBuffer());
          fsWrite(asrModule, dir + '/' + local, buf);
        }
        if (!streamRec) {
          streamRec = self.VaniAsrGlue.createOnlineRecognizer(asrModule, {
            featConfig: { sampleRate: 16000, featureDim: 80 },
            modelConfig: {
              transducer: { encoder: dir + '/encoder.onnx', decoder: dir + '/decoder.onnx', joiner: dir + '/joiner.onnx' },
              tokens: dir + '/tokens.txt', numThreads: 1, provider: 'cpu', debug: 0,
            },
            decodingMethod: 'greedy_search',
            ...(m.enablePadding ? {enablePadding: true, enable_padding: true} : {}),
            /* The glue REPLACES its defaults with whatever object the caller passes
               (`if (myConfig) recognizerConfig = myConfig`), so a partial object silently
               zeroes enableEndpoint, the endpoint rules, maxActivePaths and hotwords.
               m.fullConfig passes the glue's own defaults back with our fields on top. */
            ...(m.fullConfig ? {
              maxActivePaths: 4,
              enableEndpoint: 1,
              rule1MinTrailingSilence: 2.4,
              rule2MinTrailingSilence: 1.2,
              rule3MinUtteranceLength: 20,
              hotwordsFile: '',
              hotwordsScore: 1.5,
              ctcFstDecoderConfig: {graph: '', maxActive: 3000},
              ruleFsts: '',
              ruleFars: '',
            } : {}),
          });
        }
        const loadMs = Math.round(performance.now() - tLoad);
        const samples = new Float32Array(m.buffer);
        const stream = streamRec.createStream();
        const chunk = m.chunk || 1600;  // default 100 ms; m.chunk is a probe only
        const per = [];
        let lastText = '';
        /* Input normalisation stage (probe; the gate does not set m.agc). Rolling one
           second of chunk statistics, target -20 dBFS RMS, gain clamped to 0..30 dB and
           smoothed per chunk. It only ever sees audio already handed to the stream, so a
           realtime caller can run it. */
        const agcState = m.agc ? {win: [], gain: 1} : null;
        const agcChunk = (arr, st) => {
          let peak = 0, sq = 0;
          for (let i = 0; i < arr.length; i++) { const a = Math.abs(arr[i]); if (a > peak) peak = a; sq += arr[i] * arr[i]; }
          st.win.push({peak, sq, n: arr.length});
          if (st.win.length > 10) st.win.shift();
          let ssum = 0, sn = 0;
          for (const w of st.win) { ssum += w.sq; sn += w.n; }
          const rms = sn ? Math.sqrt(ssum / sn) : 0;
          const want = rms > 1e-6 ? Math.min(31.6, Math.max(1, 0.1 / rms)) : 1;
          st.gain = st.gain * 0.7 + want * 0.3;
          const out = new Float32Array(arr.length);
          for (let i = 0; i < arr.length; i++) { const v = arr[i] * st.gain; out[i] = v > 1 ? 1 : (v < -1 ? -1 : v); }
          return out;
        };
        let decodes = 0;
        let firstTextDecode = -1;
        const pacedStart = performance.now();
        for (let o = 0; o < samples.length; o += chunk) {
          if (m.pace) {
            /* feed at realtime: chunk k is due at k*100 ms from the first dispatch */
            const due = pacedStart + (o / chunk) * 100;
            const wait = due - performance.now();
            if (wait > 0) await new Promise(r => setTimeout(r, wait));
          }
          const t0 = performance.now();
          let feed = samples.subarray(o, Math.min(o + chunk, samples.length));
          if (agcState) feed = agcChunk(feed, agcState);
          stream.acceptWaveform(16000, feed);
          /* probe: how many decode calls happen, and which one first produced text. A model
             that decodes and emits nothing is a different defect from one that is never
             decoded. */
          while (streamRec.isReady(stream)) {
            streamRec.decode(stream);
            decodes++;
            if (firstTextDecode < 0) {
              const probe = (streamRec.getResult(stream) || {}).text || '';
              if (probe.trim()) firstTextDecode = decodes;
            }
          }
          const r = streamRec.getResult(stream);
          const ms = performance.now() - t0;
          const text = (r.text || '').trim();
          const endpoint = streamRec.isEndpoint(stream);
          per.push({at_s: Math.round((o + chunk) / 160) / 100, ms: Math.round(ms * 10) / 10, chars: text.length, endpoint, ...(m.collectText ? {text} : {})});
          if (endpoint) { lastText += ' ' + text; streamRec.reset(stream); }
        }
        /* A stream has to be told it is over. The sherpa-onnx reference example feeds
           0.5 s of zeros after the last real sample and decodes again before reading the
           final result; without it the last word of a recording is truncated. ON by
           default on this path (m.tailPad === false turns it off, which is only for the
           measurement that shows what it recovers). */
        let tailAdded = null;
        if (m.tailPad !== false) {
          const beforeText = (streamRec.getResult(stream) || {}).text || '';
          const pad = new Float32Array(8000);
          stream.acceptWaveform(16000, pad);
          while (streamRec.isReady(stream)) streamRec.decode(stream);
          const afterText = (streamRec.getResult(stream) || {}).text || '';
          tailAdded = afterText.length - beforeText.length;
        }
        const tEnd = performance.now();
        const fin = streamRec.getResult(stream);
        const finalText = (lastText + ' ' + ((fin && fin.text) || '')).trim();
        stream.free();
        post('stream-bench-done', {load_ms: loadMs, per, text: finalText, wall_ms: Math.round(tEnd - t0Total), audio_s: samples.length / 16000, decodes, rec_config: {enableEndpoint: streamRec.config.enableEndpoint, rule1MinTrailingSilence: streamRec.config.rule1MinTrailingSilence, hotwordsScore: streamRec.config.hotwordsScore, maxActivePaths: streamRec.config.maxActivePaths}, first_text_decode: firstTextDecode, tail_added_chars: tailAdded, agc_gain: agcState ? Math.round(agcState.gain * 100) / 100 : null});
        break;
      }
      /* Harness-only: the VAD's own pause map for a buffer, one flag per 32 ms window. The window
         sweep argued about where a window should start; the question it could not answer is where a
         window should END, and that needs the detector's boundaries rather than a fixed offset. */
      case 'bench-vad': {
        if (!HARNESS.bench) { post('bench-vad-done', {refused: true}); break; }
        await ensureVad();
        const vpcm = new Float32Array(m.buffer);
        vad.reset();
        const det = [];
        for (let i = 0; i + 512 <= vpcm.length; i += 512) {
          vad.acceptWaveform(vpcm.subarray(i, i + 512));
          det.push(vad.isDetected() ? 1 : 0);
          while (!vad.isEmpty()) vad.pop();
        }
        post('bench-vad-done', {det, win_ms: 32});
        break;
      }
      case 'bench': {
        const samples = new Float32Array(m.buffer);
        const t0 = performance.now();
        const text = asrDecode(samples);
        const ms = performance.now() - t0;
        post('bench-done', { ms: Math.round(ms), text, dur: samples.length / 16000 });
        break;
      }
      default:
        post('error', { message: 'unknown message ' + m.type });
    }
  } catch (e) {
    post('error', { message: (e && e.message) || String(e), during: m.type });
  }
};

/* Test seam (used by tests/run.mjs): the IDB degradation path only runs when
   a model byte is actually missing, so the suite pokes it directly. */
self.__VANI_ENGINE_TEST = { idbOpen, noteStorageDegraded, getDenoiseState: () => ({ on: useDenoise, wanted: denoiseWanted, ready: !!denoiser }), getRefineState: () => ({ wanted: refineWanted, ready: refineReady, loading: refineLoading, baseResident: !!recognizers.base }) };

if (__chan) __chan.addEventListener('message', (ev) => { if (ev.data && ev.data.__fromEngine) return; __handler(ev); });
else self.onmessage = (ev) => __handler(ev);
