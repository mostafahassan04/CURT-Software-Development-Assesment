export default function ConfirmationModal({ isOpen, onClose, title, description, actions }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[999] grid h-screen w-screen place-items-center bg-gray-600 bg-opacity-40 transition-opacity duration-300">
      <div className="relative m-4 p-4 w-2/5 min-w-[40%] max-w-[40%] rounded-lg bg-white shadow-sm">
        {/* Header */}
        <div className="flex shrink-0 items-center pb-4 text-xl font-medium text-slate-800">
          {title}
        </div>

        {/* Body */}
        <div className="relative border-t border-slate-200 py-4 leading-normal text-slate-600 font-light">
          {description}
        </div>

        {/* Footer / Actions */}
        <div className="flex shrink-0 flex-wrap items-center pt-4 justify-end">
          {actions ? (
            actions
          ) : (
            <>
              <button
                onClick={onClose}
                className="rounded-md border border-transparent py-2 px-4 text-center text-sm transition-all text-slate-600 hover:bg-slate-100"
                type="button"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  alert("Confirmed!");
                  onClose();
                }}
                className="rounded-md bg-green-600 py-2 px-4 border border-transparent text-center text-sm text-white transition-all shadow-md hover:shadow-lg ml-2"
                type="button"
              >
                Confirm
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
