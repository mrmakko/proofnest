declare module "opentimestamps" {
    namespace Ops {
        class OpSHA256 {
            constructor()
        }
    }
    class DetachedTimestampFile {
        static fromHash(op: Ops.OpSHA256, digest: Uint8Array): DetachedTimestampFile
        serializeToBytes(): Uint8Array
    }
    function stamp(detached: DetachedTimestampFile): Promise<void>

    const OpenTimestamps: {
        Ops: typeof Ops
        DetachedTimestampFile: typeof DetachedTimestampFile
        stamp: typeof stamp
    }
    export default OpenTimestamps
    export { Ops, DetachedTimestampFile, stamp }
}
