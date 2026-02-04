// components/ConfirmDeleteModal.jsx
export default function ConfirmDeleteModal({
  title,
  closeModal,
  handelDelete,
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4 backdrop-blur-sm">
      <div className="animate-fadeIn bg-main w-full max-w-md rounded-2xl p-6 shadow-xl">
        {/* Title */}
        <h2 className="text-primary text-xl font-semibold">Confirm Deletion</h2>

        {/* Message */}
        <p className="text-secondary mt-2 text-sm">
          Are you sure you want to delete{" "}
          <span className="font-medium text-red-600">{title}</span>? This action
          cannot be undone.
        </p>

        {/* Buttons */}
        <div className="mt-6 flex justify-end gap-3">
          <button
            onClick={closeModal}
            className="border-secondaryBg text-secondary hover:text-primary rounded-lg border px-4 py-2 text-sm font-medium transition"
          >
            Cancel
          </button>

          <button
            onClick={handelDelete}
            className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-700"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
