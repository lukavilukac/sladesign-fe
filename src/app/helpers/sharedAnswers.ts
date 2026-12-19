// All visitors share one answer until it is `seconds` old. When a new one cannot be read, the last good answer stays in use.
// An error for which `isFinal` is true is an answer too: it removes what was saved.
export const sharedAnswers = (seconds: number, isFinal: (error: unknown) => boolean) => {
    const saved = new Map<string, { until: number, answer: Promise<any> }>();

    return <T>(key: string, load: () => Promise<T>): Promise<T> => {
        const last = saved.get(key);
        if (last && Date.now() < last.until) return last.answer;

        const answer = load().catch(error => {
            if (last && !isFinal(error)) return last.answer;
            saved.delete(key);
            throw error;
        });
        saved.set(key, { until: Date.now() + seconds * 1000, answer });

        return answer;
    };
};
