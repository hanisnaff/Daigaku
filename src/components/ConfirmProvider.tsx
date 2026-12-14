import {createContext,useCallback,useContext,useRef,useState,type ReactNode} from "react";
type ConfirmOptions={title:string;message:string;confirmLabel?:string;danger?:boolean};
type ConfirmFn=(options:ConfirmOptions)=>Promise<boolean>;
const ConfirmContext=createContext<ConfirmFn|null>(null);
export function ConfirmProvider({children}:{children:ReactNode}){
 const [dialog,setDialog]=useState<ConfirmOptions|null>(null);
 const resolver=useRef<((value:boolean)=>void)|null>(null);
 const confirm=useCallback((options:ConfirmOptions)=>new Promise<boolean>(resolve=>{resolver.current=resolve;setDialog(options);}),[]);
 const settle=(value:boolean)=>{resolver.current?.(value);resolver.current=null;setDialog(null);};
 return <ConfirmContext.Provider value={confirm}>{children}{dialog&&<div className="dialog-backdrop" role="presentation"><section className="confirm-dialog" role="alertdialog" aria-modal="true" aria-labelledby="global-confirm-title" aria-describedby="global-confirm-message"><div className="section-kicker">PLEASE CONFIRM</div><h2 id="global-confirm-title">{dialog.title}</h2><p id="global-confirm-message">{dialog.message}</p><div className="dialog-actions"><button type="button" className="button button-secondary" onClick={()=>settle(false)}>Cancel</button><button type="button" className={"button "+(dialog.danger?"button-danger":"button-primary")} onClick={()=>settle(true)}>{dialog.confirmLabel??"Confirm"}</button></div></section></div>}</ConfirmContext.Provider>;
}
export function useConfirm(){const value=useContext(ConfirmContext);if(!value)throw new Error("useConfirm must be used within ConfirmProvider");return value;}
