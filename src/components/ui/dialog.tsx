import * as React from "react"
import { cn } from "../../lib/utils"

const Dialog = Object.assign(
  React.forwardRef<HTMLDialogElement, React.HTMLAttributes<HTMLDialogElement> & { open?: boolean; onOpenChange?: (open: boolean) => void }>(({ className, children, open, onOpenChange, ...props }, ref) => {
    const dialogRef = React.useRef<HTMLDialogElement>(null)
    
    React.useImperativeHandle(ref, () => dialogRef.current!)

    React.useEffect(() => {
      const dialog = dialogRef.current
      if (!dialog) return
      
      if (open) {
        dialog.showModal()
      } else {
        dialog.close()
      }
    }, [open])

    React.useEffect(() => {
      const dialog = dialogRef.current
      if (!dialog) return
      const handleCancel = (e: Event) => {
        e.preventDefault()
        onOpenChange?.(false)
      }
      dialog.addEventListener('cancel', handleCancel)
      return () => dialog.removeEventListener('cancel', handleCancel)
    }, [onOpenChange])

    return (
      <dialog
        ref={dialogRef}
        className={cn(
          "backdrop:bg-black/50 backdrop:backdrop-blur-sm open:animate-in open:fade-in-0 open:zoom-in-95 closed:animate-out closed:fade-out-0 closed:zoom-out-95",
          "m-auto rounded-xl bg-white p-0 shadow-2xl overflow-hidden w-full outline-none",
          className
        )}
        onClick={(e) => {
          if (e.target === dialogRef.current) {
            onOpenChange?.(false)
          }
        }}
        {...props}
      >
        <div className="flex flex-col relative w-full h-full max-h-[90vh]">
          {children}
        </div>
      </dialog>
    )
  }),
  {
    Trigger: function DialogTrigger({ children, onClick }: { children: React.ReactNode; onClick?: () => void }) {
      return <div onClick={onClick} className="inline-block">{children}</div>
    },
    Title: function DialogTitle({ children, className }: { children: React.ReactNode; className?: string }) {
      return <h2 className={cn("text-lg font-semibold leading-none tracking-tight", className)}>{children}</h2>
    },
    Header: function DialogHeader({ children, className }: { children: React.ReactNode; className?: string }) {
      return <div className={cn("flex flex-col space-y-1.5 p-6 pb-4 border-b", className)}>{children}</div>
    },
    Content: function DialogContent({ children, className }: { children: React.ReactNode; className?: string }) {
      return <div className={cn("flex-1 overflow-y-auto p-6", className)}>{children}</div>
    },
    Close: function DialogClose({ onClick }: { onClick?: () => void }) {
      return (
        <button onClick={onClick} className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
          <span className="sr-only">Close</span>
        </button>
      )
    }
  }
)

export { Dialog }
