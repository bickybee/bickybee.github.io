import { useEffect } from 'react';
import styles from './about.module.css'
import { ResponsiveImage } from '../../components/ResponsiveImage';

export function AboutPage() {

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className={styles.contentWrapper}>
            <div className={styles.grid}>
                <div className={styles.gridItem}>
                    <ResponsiveImage
                        src="/media/about/hiking-portrait.jpg"
                        alt="Portrait of Vicky."
                        title="Portrait of Vicky."
                        sizes="(max-width: 900px) min(90vw, 600px), min(50vw, 600px)"
                        loading="eager"
                        fetchPriority="high"
                    />
                </div>
                <div className={styles.gridItem + " fade-in"}>
                    <div className={styles.aboutGrid}>
                        <div className={styles.aboutContent}>
                            <h1>Hi! I'm Vicky.</h1>

                            I love to make things. I draw from experience in software engineering, human-computer interaction,
                            and interactive media to create experiences that are reliable, intentional, and delightful.
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}