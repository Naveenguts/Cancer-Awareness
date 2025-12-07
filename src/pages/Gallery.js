export default function Gallery() {
  const galleryImages = [
    {
      id: 1,
      url: "https://images.unsplash.com/photo-1576091160550-112169f1b3f2?w=400&h=300&fit=crop",
      title: "Cancer Awareness Campaign",
      description: "Community awareness event"
    },
    {
      id: 2,
      url: "https://images.unsplash.com/photo-1579154204601-01d82b27c100?w=400&h=300&fit=crop",
      title: "Health Screening Program",
      description: "Free health check-up drive"
    },
    {
      id: 3,
      url: "https://images.unsplash.com/photo-1631217314830-4a28f816ddb6?w=400&h=300&fit=crop",
      title: "Medical Support",
      description: "Patient counseling sessions"
    },
    {
      id: 4,
      url: "https://images.unsplash.com/photo-1576091160633-112125c3a3db?w=400&h=300&fit=crop",
      title: "Survivor Stories",
      description: "Inspiring stories from survivors"
    },
    {
      id: 5,
      url: "https://images.unsplash.com/photo-1631217314830-4a28f816ddb6?w=400&h=300&fit=crop",
      title: "Research & Development",
      description: "Cancer research initiatives"
    },
    {
      id: 6,
      url: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=400&h=300&fit=crop",
      title: "Community Outreach",
      description: "Educational workshops"
    },
    {
      id: 7,
      url: "https://images.unsplash.com/photo-1579154204601-01d82b27c100?w=400&h=300&fit=crop",
      title: "Prevention Workshop",
      description: "Healthy living seminars"
    },
    {
      id: 8,
      url: "https://images.unsplash.com/photo-1576091160633-112125c3a3db?w=400&h=300&fit=crop",
      title: "Support Groups",
      description: "Patient support meetings"
    }
  ];

  return (
    <main style={{ maxWidth: 1200, margin: "0 auto", padding: "36px 18px" }}>
      <h1 style={{ color: "#6b2b7a", fontSize: 36, marginBottom: 18 }}>Gallery</h1>
      
      <section style={{ background: "#fff", padding: 24, borderRadius: 8, marginBottom: 24, boxShadow: "0 2px 6px rgba(0,0,0,0.06)" }}>
        <h2 style={{ color: "#6b2b7a", fontSize: 24 }}>Photo Gallery</h2>
        <p style={{ color: "#444", marginBottom: 18 }}>View our collection of images from awareness campaigns, events, and community outreach programs.</p>
        
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 16 }}>
          {galleryImages.map((image) => (
            <div key={image.id} style={{ borderRadius: 8, overflow: "hidden", boxShadow: "0 2px 8px rgba(0,0,0,0.1)", transition: "transform 0.3s ease", cursor: "pointer" }} onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.05)"} onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}>
              <img src={image.url} alt={image.title} style={{ width: "100%", height: 250, objectFit: "cover" }} />
              <div style={{ padding: 12, background: "#fff" }}>
                <h3 style={{ color: "#6b2b7a", fontSize: 16, margin: "0 0 6px 0" }}>{image.title}</h3>
                <p style={{ color: "#666", fontSize: 13, margin: 0 }}>{image.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section style={{ background: "#fff", padding: 24, borderRadius: 8, boxShadow: "0 2px 6px rgba(0,0,0,0.06)" }}>
        <h3 style={{ color: "#6b2b7a" }}>Share Your Story</h3>
        <p style={{ color: "#444" }}>We'd love to feature stories from patients, survivors, and supporters. Email us at media@indiancancersociety.org</p>
      </section>
    </main>
  );
}
