import { Trash2, Edit2, Calendar } from 'lucide-react';

export default function NoteItem({ note, onEdit, onDelete }) {
  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'Haute': return 'bg-red-100 text-red-800 border-red-200';
      case 'Moyenne': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'Basse': return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('fr-FR', options);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow duration-300">
      <div className="p-5">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-lg font-bold text-gray-800 break-words flex-1 pr-4">{note.title}</h3>
          <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getPriorityColor(note.priority)}`}>
            {note.priority}
          </span>
        </div>
        
        {note.content && (
          <p className="text-gray-600 text-sm mb-4 line-clamp-3 whitespace-pre-wrap">
            {note.content}
          </p>
        )}
        
        <div className="flex items-center text-xs text-gray-400 mb-4 mt-auto">
          <Calendar size={14} className="mr-1" />
          <span>{formatDate(note.created_at)}</span>
        </div>
        
        <div className="flex justify-end space-x-2 pt-3 border-t border-gray-50">
          <button 
            onClick={() => onEdit(note)}
            className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
            title="Modifier"
          >
            <Edit2 size={18} />
          </button>
          <button 
            onClick={() => {
              if(window.confirm('Voulez-vous vraiment supprimer cette note ?')) {
                onDelete(note.id);
              }
            }}
            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            title="Supprimer"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
