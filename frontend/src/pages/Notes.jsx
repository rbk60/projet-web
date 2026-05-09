import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../services/api';
import NoteItem from '../components/NoteItem';
import NoteForm from '../components/NoteForm';
import { LogOut, Plus, Search, Filter } from 'lucide-react';
import toast from 'react-hot-toast';

export default function Notes() {
  const { user, logout } = useContext(AuthContext);
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingNote, setEditingNote] = useState(null);
  
  // Filtering state
  const [filterPriority, setFilterPriority] = useState('Toutes');
  const [searchQuery, setSearchQuery] = useState('');

  const fetchNotes = async () => {
    try {
      const response = await api.get('/notes');
      setNotes(response.data);
    } catch (error) {
      toast.error('Erreur lors du chargement des notes');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  const handleAddNote = async (data) => {
    try {
      await api.post('/notes', data);
      toast.success('Note créée avec succès');
      setIsFormOpen(false);
      fetchNotes();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Erreur lors de la création');
    }
  };

  const handleUpdateNote = async (data) => {
    try {
      await api.put(`/notes/${editingNote.id}`, data);
      toast.success('Note mise à jour');
      setEditingNote(null);
      setIsFormOpen(false);
      fetchNotes();
    } catch (error) {
      toast.error('Erreur lors de la mise à jour');
    }
  };

  const handleDeleteNote = async (id) => {
    try {
      await api.delete(`/notes/${id}`);
      toast.success('Note supprimée');
      fetchNotes();
    } catch (error) {
      toast.error('Erreur lors de la suppression');
    }
  };

  const openEditForm = (note) => {
    setEditingNote(note);
    setIsFormOpen(true);
  };

  const filteredNotes = notes.filter(note => {
    const matchPriority = filterPriority === 'Toutes' || note.priority === filterPriority;
    const matchSearch = note.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                       (note.content && note.content.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchPriority && matchSearch;
  });

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="bg-indigo-600 text-white p-2 rounded-lg">
              <span className="font-bold text-xl leading-none">N</span>
            </div>
            <h1 className="text-xl font-bold text-gray-800 hidden sm:block">Mes Notes</h1>
          </div>
          
          <div className="flex items-center space-x-4">
            <span className="text-sm font-medium text-gray-600">Salut, {user?.name}</span>
            <button 
              onClick={logout}
              className="flex items-center text-sm font-medium text-red-600 hover:text-red-700 hover:bg-red-50 px-3 py-2 rounded-lg transition-colors"
            >
              <LogOut size={16} className="mr-1" />
              <span className="hidden sm:inline">Déconnexion</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Actions & Filters */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <button 
            onClick={() => { setEditingNote(null); setIsFormOpen(true); }}
            className="flex items-center justify-center bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-3 rounded-xl font-semibold shadow-md shadow-indigo-200 transition-all active:scale-95"
          >
            <Plus size={20} className="mr-2" />
            Nouvelle note
          </button>

          <div className="flex flex-col sm:flex-row gap-3 flex-1 md:justify-end">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input 
                type="text" 
                placeholder="Rechercher..." 
                className="w-full sm:w-64 pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-sm transition-all"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <select 
                className="w-full sm:w-48 pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-sm appearance-none cursor-pointer transition-all"
                value={filterPriority}
                onChange={(e) => setFilterPriority(e.target.value)}
              >
                <option value="Toutes">Toutes les priorités</option>
                <option value="Haute">Haute</option>
                <option value="Moyenne">Moyenne</option>
                <option value="Basse">Basse</option>
              </select>
            </div>
          </div>
        </div>

        {/* Notes Grid */}
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-indigo-200 border-t-indigo-600"></div>
          </div>
        ) : filteredNotes.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredNotes.map(note => (
              <NoteItem 
                key={note.id} 
                note={note} 
                onEdit={openEditForm} 
                onDelete={handleDeleteNote} 
              />
            ))}
          </div>
        ) : (
          <div className="text-center bg-white rounded-2xl p-12 shadow-sm border border-gray-100 mt-8">
            <div className="bg-gray-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">📝</span>
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Aucune note trouvée</h3>
            <p className="text-gray-500 max-w-sm mx-auto">
              {notes.length === 0 
                ? "Vous n'avez pas encore créé de notes. Cliquez sur 'Nouvelle note' pour commencer."
                : "Aucune note ne correspond à vos filtres actuels."}
            </p>
          </div>
        )}
      </main>

      {/* Form Modal */}
      {isFormOpen && (
        <NoteForm 
          initialData={editingNote} 
          onSubmit={editingNote ? handleUpdateNote : handleAddNote} 
          onCancel={() => { setIsFormOpen(false); setEditingNote(null); }} 
        />
      )}
    </div>
  );
}
