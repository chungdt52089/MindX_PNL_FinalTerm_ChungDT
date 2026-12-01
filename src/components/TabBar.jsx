const TABS = [
  { key: 'all', label: 'All' },
  { key: 'active', label: 'Active' },
  { key: 'completed', label: 'Completed' },
]

const TabBar = ({ tab, onChange }) => {
  return (
    <div className="mt-[50px] flex justify-between border-b border-[#BDBDBD] pl-[50px] pr-[43px]">
      {TABS.map((item) => (
        <button
          key={item.key}
          type="button"
          onClick={() => onChange(item.key)}
          className="relative w-[87px] pb-[18px] text-center text-sm font-semibold leading-[17px] text-[#333333]"
        >
          {item.label}
          {tab === item.key && (
            <span className="absolute -bottom-px left-0 h-1 w-full rounded-t-[4px] bg-[#2F80ED]" />
          )}
        </button>
      ))}
    </div>
  )
}

export default TabBar
