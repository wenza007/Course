interface Props {
  index: number;
  onDrop: (index: number) => void;
}

export default function DropButton({ index, onDrop }: Props) {
  const handleDrop = () => {
    if (window.confirm("คุณต้องการถอนวิชานี้ใช่หรือไม่?")) {
      onDrop(index);
    }
  };
  return (
    <button
      onClick={handleDrop}
      className="bg-red-500 text-white px-2 py-1 rounded"
    >
      ถอน
    </button>
  );
}
